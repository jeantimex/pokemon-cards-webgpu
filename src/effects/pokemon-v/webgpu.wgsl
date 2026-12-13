struct Uniforms {
    resolution: vec2f,
    pointer: vec2f,
    rotation: vec2f,
    time: f32,
    dpr: f32,
    perspective: f32,
    opacity: f32,
    foilBrightness: f32,
    patternScaleX: f32,
    patternScaleY: f32,
    cosmosOffsetX: f32,
    cosmosOffsetY: f32,
    clipMode: f32,
    shinyKind: f32,
    hasMask: f32,
    _pad0: f32,
    _pad1: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;
@group(0) @binding(3) var foilTexture: texture_2d<f32>;
@group(0) @binding(4) var maskTexture: texture_2d<f32>;
@group(0) @binding(5) var grainTexture: texture_2d<f32>;

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(1) localPos: vec2f,
};

fn rotateX(p: vec3f, angle: f32) -> vec3f {
    let s = sin(angle);
    let c = cos(angle);
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
}

fn rotateY(p: vec3f, angle: f32) -> vec3f {
    let s = sin(angle);
    let c = cos(angle);
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
}

@vertex
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {
    var output: VertexOutput;
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;
    var p = vec3f(pos, 0.0);
    p = rotateX(p, uniforms.rotation.y);
    p = rotateY(p, uniforms.rotation.x);
    let w = uniforms.perspective - p.z;
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);
    output.uv = uv;
    output.localPos = pos;
    return output;
}

fn sdRoundedRect(p: vec2f, b: vec2f, r: f32) -> f32 {
    let q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, vec2f(0.0))) - r;
}

fn getCardSize() -> vec2f {
    let cardAspect = 0.718;
    let panePadding = 48.0 * uniforms.dpr;
    let maxWidthFromHeight = 0.6;
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);
    return vec2f(cardWidth, cardWidth / cardAspect);
}

fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

fn cssBackgroundPosition() -> vec2f {
    return vec2f(
        mix(0.37, 0.63, uniforms.pointer.x),
        mix(0.33, 0.67, uniforms.pointer.y)
    );
}

fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {
    let origin = (vec2f(1.0) - size) * pos;
    return (uv - origin) / size;
}

// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise),
// box is the background layer's dimensions (only the aspect matters).
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {
    let a = radians(angleDeg);
    let dir = vec2f(sin(a), -cos(a));
    let p = (layerUv - vec2f(0.5)) * box;
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;
    return dot(p, dir) / lineLength + 0.5;
}

fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), blend)
    );
}

fn softLightChannel(base: f32, blend: f32) -> f32 {
    let low = base - (1.0 - 2.0 * blend) * base * (1.0 - base);
    let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(max(base, 0.0)), base > 0.25);
    let high = base + (2.0 * blend - 1.0) * (d - base);
    return mix(low, high, step(0.5, blend));
}

fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {
    return vec3f(
        softLightChannel(base.r, blend.r),
        softLightChannel(base.g, blend.g),
        softLightChannel(base.b, blend.b)
    );
}

fn screenBlend(base: vec3f, blend: vec3f) -> vec3f {
    return 1.0 - (1.0 - base) * (1.0 - blend);
}

fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));
}

// CSS hue preserves the backdrop's luminosity and channel range.
fn hueBlend(base: vec3f, hue: vec3f) -> vec3f {
    let weights = vec3f(0.30, 0.59, 0.11);
    let lum = dot(base, weights);
    let saturation = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));
    let delta = hue - dot(hue, weights);
    let lo = min(delta.r, min(delta.g, delta.b));
    let hi = max(delta.r, max(delta.g, delta.b));
    let scale = saturation / max(hi - lo, 0.00001);
    let limit = min(lum / max(-lo, 0.00001), (1.0 - lum) / max(hi, 0.00001));
    return lum + delta * min(scale, limit);
}

fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {
    var c = color * brightness;
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));
    c = mix(vec3f(gray), c, saturate);
    return clamp(c, vec3f(0.0), vec3f(1.0));
}

fn alphaOver(bottom: vec4f, top: vec4f) -> vec4f {
    let a = top.a + bottom.a * (1.0 - top.a);
    let rgb = (top.rgb * top.a + bottom.rgb * bottom.a * (1.0 - top.a)) / max(a, 0.0001);
    return vec4f(rgb, a);
}

// Six 5% intervals from the first stop at 5% to its repeat at 35%.
// The shared CSS moves purple to the first stop on ::after.
fn verticalSunpillar(layerUv: vec2f, afterLayer: bool) -> vec3f {
    let colors = array<vec3f, 6>(
        vec3f(1.0, 0.478, 0.46), vec3f(1.0, 0.928, 0.38),
        vec3f(0.659, 1.0, 0.38), vec3f(0.52, 1.0, 0.968),
        vec3f(0.48, 0.584, 1.0), vec3f(0.847, 0.46, 1.0)
    );
    let t = fract((1.0 - layerUv.y - select(0.05, 0.10, afterLayer)) / 0.30) * 6.0;
    let idx = i32(floor(t));
    let f = fract(t);
    return mix(colors[idx % 6], colors[(idx + 1) % 6], f);
}

// 133deg repeating stripe, projected in the layer's px box so both the
// front and :after layers render parallel beams (only spacing differs).
fn diagonalStripeColor(layerUv: vec2f, box: vec2f) -> vec3f {
    let t = cssLinearGradientT(layerUv, 133.0, box) % 0.12;
    let dark = vec3f(14, 21, 46) / 255.0;
    let gray = vec3f(0.56, 0.64, 0.64);
    let cyan = vec3f(0.5614, 0.7586, 0.7586);
    if (t < 0.038) { return mix(dark, gray, t / 0.038); }
    if (t < 0.045) { return mix(gray, cyan, (t - 0.038) / 0.007); }
    if (t < 0.052) { return mix(cyan, gray, (t - 0.045) / 0.007); }
    if (t < 0.100) { return mix(gray, dark, (t - 0.052) / 0.048); }
    return dark;
}

// Both shine backgrounds use the same 200% wide radial gradient.
fn radialAlpha(uv: vec2f, bg: vec2f) -> f32 {
    let size = vec2f(2.0, 1.0);
    let delta = backgroundSampleUv(uv, size, bg) - uniforms.pointer;
    let box = getCardSize() * size;
    let t = length(delta * box) / length(max(uniforms.pointer, 1.0 - uniforms.pointer) * box);
    return 0.1 + 0.05 * linearStep(0.12, 0.20, t) + 0.10 * linearStep(0.20, 1.20, t);
}

fn shineLayer(uv: vec2f, bg: vec2f, alpha: f32, after: bool) -> vec3f {
    let sunSize = vec2f(2.0, select(7.0, 4.0, after));
    let sun = verticalSunpillar(backgroundSampleUv(uv, sunSize, vec2f(0.0, bg.y)), after);
    let size = vec2f(select(3.0, 1.95, after), 1.0);
    // The negative position of ::after exposes part of the preceding tile.
    let tile = fract(backgroundSampleUv(uv, size, select(bg, -bg, after)));
    let stripe = diagonalStripeColor(tile, getCardSize() * size);
    let diagonal = mix(stripe, hardLightBlend(vec3f(0), stripe), alpha);
    return hueBlend(diagonal, sun);
}

// V glare: white -> gray(0.33) 45% -> dark(0.9) 130%, hard-light at 0.5.
fn glareGradient(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let white = vec4f(1.0, 1.0, 1.0, 1.0);
    let grayish = vec4f(0.5262, 0.54, 0.5538, 0.33);
    let dark = vec4f(0.2, 0.2, 0.2, 0.9);
    if (t < 0.45) {
        return gradientMix(white, grayish, linearStep(0.0, 0.45, t));
    }
    return gradientMix(grayish, dark, linearStep(0.45, 1.30, t));
}

fn paintCard(uv: vec2f, mask: f32, opacity: f32) -> vec4f {
    let bg = cssBackgroundPosition();
    let alpha = radialAlpha(uv, bg);
    let front = shineLayer(uv, bg, alpha, false);
    let after = shineLayer(uv, bg, alpha, true);
    let glare = glareGradient(uv);
    let glareFiltered = applyFilter(glare.rgb, 0.9, 1.75, 1.0);

    // Paint the 500px grain and artwork together before the perspective transform.
    let size = floor(getCardSize() * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;
    let pixel = paintedUv(uv) * size - 0.5;
    let origin = floor(pixel) + 0.5;
    let f = fract(pixel);
    let footprint = vec2f(textureDimensions(cardTexture)) / size;
    let cardLod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);
    let grainSize = vec2f(500.0 * uniforms.dpr, size.y);
    let grainFootprint = vec2f(textureDimensions(grainTexture)) / grainSize;
    let grainLod = max(0.0, log2(max(grainFootprint.x, grainFootprint.y)));
    var result = vec4f(0);
    for (var i = 0u; i < 4u; i++) {
        let corner = vec2f(f32(i & 1u), f32(i >> 1u));
        let weight = mix(1.0 - f, f, corner);
        let pos = origin + corner;
        let grainUv = (pos - size * 0.5) / grainSize + 0.5;
        let grain = textureSampleLevel(grainTexture, repeatSampler, grainUv, grainLod).rgb;
        let base = screenBlend(front, grain);
        let upper = applyFilter(screenBlend(after, grain), 1.0, 2.5, 1.75);
        let combined = mix(base, softLightBlend(base, upper), mask);
        var shine = applyFilter(combined, 0.8, 2.95, 0.65);
        if (uniforms.hasMask < 0.5) {
            shine = applyFilter(combined, 0.7, 2.0, 0.5);
        }
        let card = textureSampleLevel(cardTexture, linearSampler, pos / size, cardLod);
        let lit = mix(card.rgb, hardLightBlend(card.rgb, glareFiltered), glare.a * 0.5 * opacity);
        let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * opacity);
        result += weight.x * weight.y * vec4f(rgb, card.a);
    }
    return result;
}

@fragment
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {
    let cardSize = getCardSize();
    let cornerRadius = 0.04;
    let pxToLocal = 2.0 * uniforms.dpr / uniforms.resolution.y;
    let dist = sdRoundedRect(localPos, cardSize, cornerRadius);

    let shadowOffset = 22.0 * pxToLocal;
    let shadowBlur = 34.0 * pxToLocal;
    let shadowSpread = -7.0 * pxToLocal;
    let shadowPos = localPos - vec2f(0.0, -shadowOffset);
    let shadowSize = cardSize + vec2f(shadowSpread);
    let shadowRadius = max(cornerRadius + shadowSpread, 0.0);
    let shadowDist = sdRoundedRect(shadowPos, shadowSize, shadowRadius);
    let shadowAlpha = 1.0 - smoothstep(-shadowBlur, shadowBlur, shadowDist);
    let shadowColor = vec4f(0.0, 0.0, 0.0, shadowAlpha);

    let cardUV = vec2f(
        (localPos.x / (cardSize.x * 2.0)) + 0.5,
        0.5 - (localPos.y / (cardSize.y * 2.0))
    );

    let maskColor = sampleCover(maskTexture, cardUV);
    let cardMask = 1.0 - smoothstep(-0.002, 0.002, dist);
    let foilMask = select(1.0, maskColor.a, uniforms.hasMask > 0.5);

    var card: vec4f;
    if (uniforms.opacity == 0.0) {
        card = sampleCard(cardUV);
    } else {
        card = paintCard(cardUV, foilMask, uniforms.opacity * cardMask);
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    let finalColor = alphaOver(shadowColor, finalCard);
    if (finalColor.a <= 0.0) { discard; }
    return finalColor;
}
