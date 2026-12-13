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

fn getCardSize() -> vec2f {
    let cardAspect = 0.718;
    let panePadding = 48.0 * uniforms.dpr;
    let maxWidthFromHeight = 0.6;
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);
    return vec2f(cardWidth, cardWidth / cardAspect);
}

fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {
    let origin = (vec2f(1.0) - size) * pos;
    return (uv - origin) / size;
}

// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise).
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {
    let a = radians(angleDeg);
    let dir = vec2f(sin(a), -cos(a));
    let p = (layerUv - vec2f(0.5)) * box;
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;
    return dot(p, dir) / lineLength + 0.5;
}

// Rainbow colors from CSS
fn getRainbowColor(index: i32) -> vec3f {
    switch(index % 7) {
        case 0: { return vec3f(0.581, 0.159, 0.159); } // hsl(0, 57%, 37%) - Red
        case 1: { return vec3f(0.597, 0.459, 0.183); } // hsl(40, 53%, 39%) - Orange
        case 2: { return vec3f(0.350, 0.560, 0.140); } // hsl(90, 60%, 35%) - Green
        case 3: { return vec3f(0.140, 0.560, 0.560); } // hsl(180, 60%, 35%) - Cyan
        case 4: { return vec3f(0.140, 0.560, 0.560); } // hsl(180, 60%, 35%) - Cyan
        case 5: { return vec3f(0.168, 0.390, 0.612); } // hsl(210, 57%, 39%) - Blue
        case 6: { return vec3f(0.367, 0.140, 0.480); } // hsl(280, 55%, 31%) - Purple
        default: { return vec3f(0.581, 0.159, 0.159); }
    }
}

// Rainbow gradient along an angle (smooth gradient through 7 colors repeated 3x)
fn rainbowGradient(uv: vec2f, angleDeg: f32, position: vec2f, size: vec2f) -> vec3f {
    let layerUv = backgroundSampleUv(uv, size, position);
    let t = cssLinearGradientT(layerUv, angleDeg, vec2f(0.718, 1.0) * size);
    let stop = clamp(t, 0.0, 1.0) * 21.0;
    let idx = i32(floor(stop));
    let f = fract(stop);
    return mix(getRainbowColor(idx), getRainbowColor(idx + 1), f);
}

// Simple diagonal gradient (2 colors)
fn diagonalGradient(uv: vec2f, position: vec2f) -> vec3f {
    let size = vec2f(2.0);
    let layerUv = backgroundSampleUv(uv, size, position);
    let t = clamp(cssLinearGradientT(layerUv, -45.0, vec2f(0.718, 1.0) * size), 0.0, 1.0);
    let color1 = vec3f(0.581, 0.159, 0.159); // Red
    let color5 = vec3f(0.140, 0.560, 0.560); // Cyan

    return mix(color1, color5, t);
}

// Blend modes
fn luminosityBlend(base: vec3f, blend: vec3f) -> vec3f {
    // CSS SetLum and ClipColor preserve hue when a channel goes out of gamut.
    let weights = vec3f(0.30, 0.59, 0.11);
    let lum = dot(blend, weights);
    let c = base + (lum - dot(base, weights));
    let low = min(c.r, min(c.g, c.b));
    let high = max(c.r, max(c.g, c.b));
    if (low < 0.0) { return lum + (c - lum) * lum / (lum - low); }
    if (high > 1.0) { return lum + (c - lum) * (1.0-lum) / (high-lum); }
    return c;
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

fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {
    return min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));
}

fn darkenBlend(base: vec3f, blend: vec3f) -> vec3f {
    return min(base, blend);
}

fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), blend)
    );
}

fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {
    var c = color * brightness;
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));
    c = mix(vec3f(gray), c, saturate);
    return clamp(c, vec3f(0.0), vec3f(1.0));
}

// Glare radial gradient
fn glareGradient(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let mid = vec4f(0.835, 0.862, 0.865, 0.25);
    if (t < 0.3) {
        return gradientMix(vec4f(0.8, 0.8, 0.8, 1), mid, t / 0.3);
    }
    return gradientMix(mid, vec4f(0.235, 0.2565, 0.265, 1), (t - 0.3) / 0.9);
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
    var card: vec4f;
    if (uniforms.opacity == 0.0) {
        card = sampleCard(cardUV);
    } else {
        let grid = paintGrid(cardUV);
        let pfc = min(1.0, length(uniforms.pointer - 0.5) * 2.0);
        let bg = 0.25 + uniforms.pointer * 0.5;
        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let tap = paintSample(grid, i);
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);
            let pos = tap.xy;
            let tileUv = pos * grid.size / (cardSize * uniforms.resolution.y);
            let foil = paintCover(foilTexture, pos, grid.size, 0.0).rgb;
            let mask = select(1.0, paintCover(maskTexture, pos, grid.size, 0.0).a, uniforms.hasMask > 0.5);
            let glitter = paintTile(glitterTexture, (tileUv - 0.375) * 4.0, 0.25);
            let base = rainbowGradient(pos, -30.0, bg, vec2f(4.0));
            var shine = luminosityBlend(softLightBlend(base, glitter), diagonalGradient(pos, bg));
            let before = applyFilter(foil, 2.5, 1.0, 1.0);
            shine = mix(shine, darkenBlend(shine, before), (pfc + 0.4) * 0.6 * mask);
            let upper = rainbowGradient(pos, -60.0, uniforms.pointer, vec2f(4.0));
            let after = applyFilter(softLightBlend(upper, glitter), pfc * 0.3 + 0.55, 2.0, 1.0);
            shine = applyFilter(colorDodgeBlend(shine, after), pfc * 0.25 + 0.6, 2.2, 0.75);
            let glare = glareGradient(pos);
            let light = applyFilter(glare.rgb, 0.9, 1.75, 1.0);
            let lit = mix(art.rgb, hardLightBlend(art.rgb, light), glare.a * pfc * 0.9 * uniforms.opacity);
            let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * uniforms.opacity);
            card += tap.z * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    return compositeCard(finalCard, box.xy, box.zw);
}
