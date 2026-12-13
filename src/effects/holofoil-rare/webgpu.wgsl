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
    viewportWidth: f32,
    _pad1: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;
@group(0) @binding(4) var maskTexture: texture_2d<f32>;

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

fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), base)
    );
}

fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), blend)
    );
}

fn screenBlend(base: vec3f, blend: vec3f) -> vec3f {
    return 1.0 - (1.0 - base) * (1.0 - blend);
}

fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));
}

fn luminosityBlend(base: vec3f, blend: vec3f) -> vec3f {
    let weights = vec3f(0.30, 0.59, 0.11);
    let lum = dot(blend, weights);
    let delta = base - dot(base, weights);
    let lo = min(delta.r, min(delta.g, delta.b));
    let hi = max(delta.r, max(delta.g, delta.b));
    let limit = min(lum / max(-lo, 0.00001), (1.0 - lum) / max(hi, 0.00001));
    return lum + delta * min(1.0, limit);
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

// --violet, --blue, --green, --yellow, --red from base.css.
fn holoRainbowColor(index: i32) -> vec3f {
    switch (((index % 5) + 5) % 5) {
        case 0: { return vec3f(0.788, 0.161, 0.945); }
        case 1: { return vec3f(0.051, 0.741, 0.914); }
        case 2: { return vec3f(0.129, 0.914, 0.522); }
        case 3: { return vec3f(0.933, 0.875, 0.063); }
        default: { return vec3f(0.973, 0.055, 0.208); }
    }
}

// 110deg gradient with 15 evenly-spaced stops (5 colors x 3): 14 intervals.
fn holoRainbow(uv: vec2f, cardBox: vec2f) -> vec3f {
    let bg = cssBackgroundPosition();
    let pos = vec2f((0.5 - bg.x) * 2.6 + 0.5, (0.5 - bg.y) * 3.5 + 0.5);
    let layerUv = fract(backgroundSampleUv(uv, vec2f(4.0), pos));
    let t = clamp(cssLinearGradientT(layerUv, 110.0, cardBox * 4.0), 0.0, 1.0) * 14.0;
    let idx = i32(floor(min(t, 13.0)));
    let f = t - floor(t);
    return mix(holoRainbowColor(idx), holoRainbowColor(idx + 1), f);
}

// The media query follows viewport width even when the panes stack.
fn scanlines(pixelX: f32) -> vec3f {
    let period = select(4.0, 2.0, uniforms.viewportWidth <= 900.0);
    return select(vec3f(0.4), vec3f(0.0), fract(pixelX / (period * uniforms.dpr)) < 0.5);
}

// :before bar gradient: black background with two gray beams per tile.
// Stops at 6% / 9% / 10.5% / 12% / 15% of the gradient line, tile ends at
// tileEnd (42% for the first layer, 30% for the second).
fn barGradient(x: f32, tileEnd: f32) -> vec3f {
    let barColor = vec3f(0.7);
    let barBg = vec3f(0.0);
    let period = tileEnd - 0.06;
    let p = fract((x - 0.06) / period) * period;
    if (p < 0.03) { return mix(barBg, barColor, linearStep(0.0, 0.03, p)); }
    if (p < 0.045) { return mix(barColor, barBg, linearStep(0.03, 0.045, p)); }
    if (p < 0.06) { return mix(barBg, barColor, linearStep(0.045, 0.06, p)); }
    if (p < 0.09) { return mix(barColor, barBg, linearStep(0.06, 0.09, p)); }
    return barBg;
}

// :before — two 90deg beam layers, screen-blended, then hard-light.
fn beamLayer(uv: vec2f) -> vec3f {
    let bg = cssBackgroundPosition();
    let pos1 = vec2f((0.5 - bg.x) * 1.65 + 0.5 + bg.y * 0.5, bg.x);
    let pos2 = vec2f((0.5 - bg.x) * -0.9 + 0.5 - bg.y * 0.75, bg.y);
    let x1 = backgroundSampleUv(uv, vec2f(2.0, 2.0), pos1).x;
    let x2 = backgroundSampleUv(uv, vec2f(2.0, 2.0), pos2).x;
    let layer = screenBlend(barGradient(fract(x2), 0.30), barGradient(fract(x1), 0.42));
    return applyFilter(layer, 1.15, 1.1, 1.0);
}

// :after — luminosity radial with per-stop alpha (0.8 / 0.1 / 1.0).
fn luminosityRadial(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let light = vec4f(0.90, 0.90, 0.90, 0.8);
    let mid = vec4f(0.78, 0.78, 0.78, 0.1);
    let dark = vec4f(0.0, 0.0, 0.0, 1.0);
    if (t < 0.25) {
        return gradientMix(light, mid, linearStep(0.0, 0.25, t));
    }
    return gradientMix(mid, dark, linearStep(0.25, 0.90, t));
}

// Artwork clip: 0 = basic (--clip), 1 = stage, 2 = trainer/item/supporter.
fn artworkClip(uv: vec2f) -> f32 {
    if (uniforms.clipMode < 0.5) {
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= 0.92 && uv.y >= 0.0985 && uv.y <= 0.4715);
    }
    if (uniforms.clipMode < 1.5) {
        // --clip-stage leaves space for the evolution badge at top left.
        let top = 0.16 - 0.02 * linearStep(0.12, 0.16, uv.x)
                       - 0.02 * linearStep(0.16, 0.17, uv.x)
                       - 0.0215 * linearStep(0.54, 0.57, uv.x);
        let right = mix(0.915, 0.92, linearStep(0.0985, 0.4715, uv.y));
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= right && uv.y >= top && uv.y <= 0.4715);
    }
    return select(0.0, 1.0, uv.x >= 0.085 && uv.x <= 0.915 && uv.y >= 0.145 && uv.y <= 0.518);
}

// Base .card__glare radial: white(0.8) 10%, white(0.65) 20%, black(0.5) 90%.
fn glareRadial(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    if (t < 0.10) {
        return vec4f(1.0, 1.0, 1.0, 0.8);
    }
    if (t < 0.20) {
        return vec4f(1.0, 1.0, 1.0, mix(0.8, 0.65, linearStep(0.10, 0.20, t)));
    }
    let f = linearStep(0.20, 0.90, t);
    return gradientMix(vec4f(1, 1, 1, 0.65), vec4f(0, 0, 0, 0.5), f);
}

// Glare :after radial: cyan-white 5%, gray(0.25) 55%, black(0.36) 110%.
fn glareAfterRadial(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let light = vec4f(0.90, 1.00, 1.00, 1.0);
    let mid = vec4f(0.39, 0.39, 0.39, 0.25);
    let dark = vec4f(0.0, 0.0, 0.0, 0.36);
    if (t < 0.55) {
        return gradientMix(light, mid, linearStep(0.05, 0.55, t));
    }
    return gradientMix(mid, dark, linearStep(0.55, 1.10, t));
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

    let cardMask = 1.0 - smoothstep(-0.002, 0.002, dist);
    var card: vec4f;
    if (uniforms.opacity == 0.0) {
        card = sampleCard(cardUV);
    } else {
        let mask = select(1.0, sampleCover(maskTexture, cardUV).a, uniforms.hasMask > 0.5);
        let opacity = uniforms.opacity * cardMask;
        let bg = glareRadial(cardUV);
        let after = glareAfterRadial(cardUV);
        let filtered = applyFilter(after.rgb, 0.6, 3.0, 1.0);
        let blended = mix(filtered, overlayBlend(bg.rgb, filtered), bg.a);
        let lum = luminosityRadial(cardUV);
        let lumColor = applyFilter(lum.rgb, 0.6, 4.0, 1.0);

        // Reconstruct the browser's flat artwork grid before projecting it.
        let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;
        let pixel = paintedUv(cardUV) * size - 0.5;
        let origin = floor(pixel) + 0.5;
        let f = fract(pixel);
        let footprint = vec2f(textureDimensions(cardTexture)) / size;
        let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);
        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));
            let weight = mix(1.0 - f, f, corner);
            let pos = origin + corner;
            let point = pos / size;
            let art = textureSampleLevel(cardTexture, linearSampler, point, lod);
            let clip = artworkClip(point);
            let glare = alphaOver(bg, vec4f(blended, after.a * clip));
            let glareRgb = applyFilter(glare.rgb, 0.8, 1.5, 1.0);
            var rgb = mix(art.rgb, overlayBlend(art.rgb, glareRgb), glare.a * 0.8 * opacity);

            // Blend at fixed card pixel centers so tilting never switches
            // a whole screen pixel between the dark and bright scanlines.
            if (clip * mask > 0.0) {
                var group = overlayBlend(scanlines(pos.x), holoRainbow(point, cardSize));
                group = mix(group, hardLightBlend(group, beamLayer(point)), mask);
                group = mix(group, luminosityBlend(group, lumColor), lum.a * mask);
                let shine = applyFilter(group, 1.1, 1.1, 1.2);
                rgb = mix(rgb, colorDodgeBlend(rgb, shine), mask * opacity);
            }
            card += weight.x * weight.y * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    let finalColor = alphaOver(shadowColor, finalCard);
    if (finalColor.a <= 0.0) { discard; }
    return finalColor;
}
