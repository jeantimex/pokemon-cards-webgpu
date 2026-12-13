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

fn pointerFromCenter() -> f32 {
    return clamp(length(uniforms.pointer - vec2f(0.5)) / 0.5, 0.0, 1.0);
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

fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));
}

fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {
    var c = color * brightness;
    c = (c - 0.5) * contrast + 0.5;
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));
    c = mix(vec3f(gray), c, saturate);
    return clamp(c, vec3f(0.0), vec3f(1.0));
}

fn alphaOver(bottom: vec4f, top: vec4f) -> vec4f {
    let a = top.a + bottom.a * (1.0 - top.a);
    let rgb = (top.rgb * top.a + bottom.rgb * bottom.a * (1.0 - top.a)) / max(a, 0.0001);
    return vec4f(rgb, a);
}

// repeating-linear-gradient(-22deg, 7 hsla stops at 5% spacing, all at 0.75
// alpha): tile spans 5%..35%, i.e. period 30% with 6 intervals.
fn rainbowColor(index: i32) -> vec3f {
    switch (((index % 7) + 7) % 7) {
        case 0: { return vec3f(0.685, 0.404, 0.796); }
        case 1: { return vec3f(0.893, 0.307, 0.287); }
        case 2: { return vec3f(0.845, 0.771, 0.215); }
        case 3: { return vec3f(0.493, 0.789, 0.251); }
        case 4: { return vec3f(0.310, 0.690, 0.665); }
        case 5: { return vec3f(0.540, 0.632, 1.000); }
        default: { return vec3f(0.693, 0.419, 0.801); }
    }
}

fn rainbowGradient(uv: vec2f, cardBox: vec2f) -> vec3f {
    let bg = cssBackgroundPosition();
    let layerUv = backgroundSampleUv(uv, vec2f(3.0, 4.0), vec2f(0.0, bg.y));
    let tRaw = cssLinearGradientT(layerUv, -22.0, cardBox * vec2f(3.0, 4.0));
    let phase = fract((tRaw - 0.05) / 0.30) * 6.0;
    let idx = i32(floor(phase));
    let f = phase - floor(phase);
    return mix(rainbowColor(idx), rainbowColor(idx + 1), f);
}

// :after — farthest-corner ELLIPSE at (pointer * 0.5 + 25%) in a 400% x 500%
// layer: white 5%, deep magenta (0.6) 40%, dark gray 120%.
fn afterEllipse(uv: vec2f) -> vec4f {
    let size = vec2f(4.0, 5.0);
    let layerUv = backgroundSampleUv(uv, size, vec2f(0.5, 0.5));
    let center = uniforms.pointer * 0.5 + vec2f(0.25);
    // Normalize by the farthest sides. The farthest corner then lies at (1, 1).
    let radii = max(center, 1.0 - center);
    let t = length((layerUv - center) / radii) / sqrt(2.0);

    let white = vec4f(1.0, 1.0, 1.0, 1.0);
    let magenta = vec4f(0.220, 0.000, 0.220, 0.6);
    let gray = vec4f(0.220, 0.220, 0.220, 1.0);
    if (t < 0.40) {
        return gradientMix(white, magenta, linearStep(0.05, 0.40, t));
    }
    return gradientMix(magenta, gray, linearStep(0.40, 1.20, t));
}

// Glare: soft-light radial, white 10%, white(0.6) 35%, slate 60%.
fn glareRadial(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let white = vec4f(1.0, 1.0, 1.0, 1.0);
    let faint = vec4f(1.0, 1.0, 1.0, 0.6);
    let slate = vec4f(0.311, 0.389, 0.389, 1.0);
    if (t < 0.10) {
        return white;
    }
    if (t < 0.35) {
        return mix(white, faint, linearStep(0.10, 0.35, t));
    }
    return gradientMix(faint, slate, linearStep(0.35, 0.60, t));
}

// The parent shine uses inset(2.8% 4% round 2.55% / 1.5%).
fn insideShine(uv: vec2f) -> bool {
    let radius = vec2f(0.0255, 0.015);
    let corner = max(abs(uv - 0.5) - vec2f(0.46, 0.472) + radius, vec2f(0));
    return length(corner / radius) <= 1.0;
}

@fragment
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {
    let cardSize = getCardSize();
    let box = cardBox(localPos, cardSize);
    let dist = cardDistance(box.xy, box.zw);
    let cardUV = vec2f(
        (localPos.x / (cardSize.x * 2.0)) + 0.5,
        0.5 - (localPos.y / (cardSize.y * 2.0))
    );

    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);
    let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;
    let footprint = vec2f(textureDimensions(cardTexture)) / size;
    // Unmasked illustrations use the browser-style mip chain for both idle and tilt.
    let bias = select(0.47, 0.4, uniforms.hasMask > 0.5);
    let lod = max(0.0, log2(max(footprint.x, footprint.y)) - bias);
    var card: vec4f;
    if (uniforms.opacity == 0.0) {
        if (uniforms.hasMask > 0.5) {
            card = sampleCard(cardUV);
        } else {
            card = textureSampleLevel(cardTexture, linearSampler, paintedUv(cardUV), lod);
        }
    } else {
        let opacity = uniforms.opacity * cardMask;
        let pfc = pointerFromCenter();
        let glare = glareRadial(cardUV);
        let rainbow = rainbowGradient(cardUV, cardSize);
        let after = afterEllipse(cardUV);
        let filtered = applyFilter(after.rgb, pfc * 0.2 + 0.4, 0.85, 1.1);
        // Hard-light blends only with the covered part of the 75% opaque rainbow.
        let blended = mix(filtered, hardLightBlend(rainbow, filtered), 0.75);

        // Reconstruct the browser's flat artwork grid before projecting it.
        let pixel = paintedUv(cardUV) * size - 0.5;
        let origin = floor(pixel) + 0.5;
        let f = fract(pixel);
        let maskDims = vec2f(textureDimensions(maskTexture));
        let ratio = size / maskDims;
        let scale = max(ratio.x, ratio.y);
        let maskSize = max(size, floor(maskDims * scale));
        let maskOrigin = floor((size - maskSize) * 0.5 + 0.5);
        let maskLod = max(0.0, -log2(scale));

        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));
            let weight = mix(1.0 - f, f, corner);
            let pos = origin + corner;
            let point = pos / size;
            let art = textureSampleLevel(cardTexture, linearSampler, point, lod);
            var rgb = mix(art.rgb, softLightBlend(art.rgb, glare.rgb), glare.a * opacity);
            if (insideShine(point)) {
                // CSS masks ::after and the filtered parent independently.
                let maskUv = (pos - maskOrigin) / maskSize;
                let alpha = textureSampleLevel(maskTexture, linearSampler, maskUv, maskLod).a;
                let mask = select(1.0, alpha, uniforms.hasMask > 0.5);
                let group = alphaOver(vec4f(rainbow, 0.75), vec4f(blended, after.a * mask));
                let shine = applyFilter(group.rgb, pfc * 0.3 + 0.5, 2.3, 1.0);
                rgb = mix(rgb, colorDodgeBlend(rgb, shine), group.a * mask * opacity);
            }
            card += weight.x * weight.y * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    return compositeCard(finalCard, box.xy, box.zw);
}
