struct Uniforms {
    resolution: vec2f,
    pointer: vec2f,
    rotation: vec2f,
    time: f32,
    dpr: f32,
    perspective: f32,
    opacity: f32,
    _pad0: f32,
    _pad1: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;
@group(0) @binding(3) var foilTexture: texture_2d<f32>;
@group(0) @binding(4) var maskTexture: texture_2d<f32>;
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;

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

// Blend modes
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {
    return min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));
}

fn colorBurnBlend(base: vec3f, blend: vec3f) -> vec3f {
    return vec3f(1.0) - min((vec3f(1.0) - base) / max(blend, vec3f(0.0001)), vec3f(1.0));
}

fn softLightChannel(base: f32, blend: f32) -> f32 {
    if (blend <= 0.5) {
        return base - (1.0 - 2.0 * blend) * base * (1.0 - base);
    } else {
        let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(base), base > 0.25);
        return base + (2.0 * blend - 1.0) * (d - base);
    }
}

fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {
    return vec3f(
        softLightChannel(base.r, blend.r),
        softLightChannel(base.g, blend.g),
        softLightChannel(base.b, blend.b)
    );
}

fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), base)
    );
}

// CSS saturation uses channel range and preserves the backdrop luminosity.
fn saturationBlend(base: vec3f, saturation: f32) -> vec3f {
    let weights = vec3f(0.30, 0.59, 0.11);
    let lum = dot(base, weights);
    let low = min(base.r, min(base.g, base.b));
    let high = max(base.r, max(base.g, base.b));
    if (high <= low) { return base; }
    // Limit the scale to keep the result in gamut without shifting luminosity.
    let scale = min(saturation / (high - low),
                    min(lum / max(lum - low, 0.00001), (1.0 - lum) / max(high - lum, 0.00001)));
    return lum + (base - lum) * scale;
}

// The ::after gradient starts at 5% and repeats at 35%, with six intervals.
fn stripeSaturation(uv: vec2f) -> f32 {
    let colors = array<vec3f, 6>(
        vec3f(0.847, 0.46, 1.0), vec3f(1.0, 0.478, 0.46),
        vec3f(1.0, 0.928, 0.38), vec3f(0.659, 1.0, 0.38),
        vec3f(0.52, 1.0, 0.968), vec3f(0.48, 0.584, 1.0)
    );
    let centered = uniforms.pointer - 0.5;
    let pos = 0.5 - centered * vec2f(0.26, 0.34) * 3.0;
    let size = vec2f(4.0, 8.0);
    let layer = (uv + (size - 1.0) * pos) / size;
    let angle = radians(133.0);
    let axis = vec2f(sin(angle), -cos(angle)) * size * getCardSize();
    let t = dot(layer, axis) / (axis.x + axis.y);
    let phase = fract((t - 0.05) / 0.30) * 6.0;
    let i = u32(phase) % 6u;
    let color = mix(colors[i], colors[(i + 1u) % 6u], fract(phase));
    let brightness = 0.75 - min(length(centered), 0.5);
    return brightness * (max(color.r, max(color.g, color.b)) - min(color.r, min(color.g, color.b)));
}

fn radialStops(t: f32, stops: vec3f, a: vec4f, b: vec4f, c: vec4f) -> vec4f {
    if (t < stops.y) {
        return gradientMix(a, b, linearStep(t, stops.x, stops.y));
    }
    return gradientMix(b, c, linearStep(t, stops.y, stops.z));
}

fn linearStep(t: f32, start: f32, end: f32) -> f32 {
    return clamp((t - start) / (end - start), 0.0, 1.0);
}

// Blend an opaque image over a radial background with partial coverage.
fn burnOver(radial: vec4f, image: vec3f) -> vec3f {
    return mix(image, colorBurnBlend(radial.rgb, image), radial.a);
}

const PALE = vec3f(0.92, 0.913, 0.88);
const GREEN = vec3f(0.24, 0.36, 0.30);

fn paintLayer(uv: vec2f, t: f32, foil: vec3f, mask: f32, opacity: f32) -> vec4f {
    let radial = radialStops(t, vec3f(0.1, 0.5, 0.9),
        vec4f(0.08, 0.12, 0.10, 1), vec4f(0.756, 0.844, 0.84, 0.1), vec4f(0.95, 0.95, 0.95, 0.98));
    let underFoil = radialStops(t, vec3f(0.1, 0.5, 0.6),
        vec4f(PALE, 0.95), vec4f(0.710, 0.545, 0.643, 0.5), vec4f(0, 0, 0, 1));
    let etched = burnOver(underFoil, foil);
    let saturation = stripeSaturation(uv);

    // Composite the two 25% tiles on the card grid before projecting the shine.
    let size = floor(getCardSize() * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;
    let pixel = paintedUv(uv) * size - 0.5;
    let origin = floor(pixel) + 0.5;
    let f = fract(pixel);
    let footprint = vec2f(textureDimensions(glitterTexture)) / (size * 0.25);
    let lod = max(0.0, log2(min(footprint.x, footprint.y)) - 1.0);
    let glare = glareLayer(t, mask);
    let cardFootprint = vec2f(textureDimensions(cardTexture)) / size;
    // The four projected samples add a second bilinear filter. A small negative
    // bias keeps type and fine artwork close to the browser's rasterized layer.
    let cardLod = max(0.0, log2(max(cardFootprint.x, cardFootprint.y)) - 0.4);
    var result = vec4f(0);
    for (var i = 0u; i < 4u; i++) {
        let corner = vec2f(f32(i & 1u), f32(i >> 1u));
        let weight = mix(1.0 - f, f, corner);
        let pos = (origin + corner) / size;
        let a = (pos - vec2f(0.40, 0.45) * 0.75) / 0.25;
        let b = (pos - vec2f(0.55) * 0.75) / 0.25;
        let glitterA = textureSampleLevel(glitterTexture, repeatSampler, a, lod).rgb;
        let glitterB = textureSampleLevel(glitterTexture, repeatSampler, b, lod).rgb;
        let base = softLightBlend(burnOver(radial, glitterB), glitterA);
        let combined = mix(base, max(base, etched), 0.5);
        let saturated = saturationBlend(combined, saturation);
        let gray = dot(saturated, vec3f(0.2126, 0.7152, 0.0722));
        let shine = mix(vec3f(gray), saturated, 0.9);

        // The shine has z-index 3. Dodge against the card after the glare overlay.
        let card = textureSampleLevel(cardTexture, linearSampler, pos, cardLod);
        let lit = mix(card.rgb, overlayBlend(card.rgb, glare.rgb), glare.a * opacity);
        let rgb = mix(lit, colorDodgeBlend(lit, shine), opacity * mask);
        result += weight.x * weight.y * vec4f(rgb, card.a);
    }
    return result;
}

fn glareLayer(t: f32, mask: f32) -> vec4f {
    let base = radialStops(t, vec3f(0, 0.45, 1.2),
        vec4f(PALE, 0.45), vec4f(GREEN, 0.45), vec4f(0, 0, 0, 0.9));
    let upper = radialStops(t, vec3f(0, 0.45, 0.9),
        vec4f(PALE, 0.75), vec4f(GREEN, 0.65), vec4f(0, 0, 0, 1));
    let filtered = clamp(upper.rgb * 1.5 - 0.25, vec3f(0), vec3f(1));
    // The masked overlay is a child of the glare. Apply the parent filter last.
    let src = mix(filtered, overlayBlend(base.rgb, filtered), base.a);
    let coverage = upper.a * mask;
    let alpha = coverage + base.a * (1.0 - coverage);
    let rgb = mix(base.rgb, src, coverage / alpha);
    return vec4f(clamp(rgb * 1.8 - 0.5, vec3f(0), vec3f(1)), alpha);
}

@fragment
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {
    let cardSize = getCardSize();
    let cornerRadius = 0.04;
    let pxToLocal = 2.0 * uniforms.dpr / uniforms.resolution.y;

    let dist = sdRoundedRect(localPos, cardSize, cornerRadius);

    // Shadow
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

    let foilColor = sampleCover(foilTexture, cardUV).rgb;
    let maskColor = sampleCover(maskTexture, cardUV);
    let foilMask = maskColor.a;
    let cardMask = 1.0 - smoothstep(-0.002, 0.002, dist);

    let t = circleRadiusFraction(cardUV, uniforms.pointer);
    let opacity = uniforms.opacity * cardMask;
    let painted = paintLayer(cardUV, t, foilColor, foilMask, opacity);
    let finalCard = vec4f(painted.rgb, painted.a * cardMask);
    let finalColor = vec4f(
        mix(shadowColor.rgb, finalCard.rgb, finalCard.a),
        max(shadowColor.a, finalCard.a)
    );

    if (finalColor.a <= 0.0) { discard; }
    return finalColor;
}
