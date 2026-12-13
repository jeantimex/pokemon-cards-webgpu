@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;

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
    let perspective = uniforms.perspective;
    let w = perspective - p.z;
    let x = (p.x / canvasAspect) * perspective;
    let y = p.y * perspective;
    output.position = vec4f(x, y, 0.0, w);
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

// CSS: radial-gradient(farthest-corner circle at pointer, white 10%, white 20%, black 90%)
fn glareLayer(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let white = vec4f(1, 1, 1, 0.65);
    let inner = gradientMix(vec4f(1, 1, 1, 0.8), white, clamp((t - 0.1) / 0.1, 0.0, 1.0));
    let glare = gradientMix(inner, vec4f(0, 0, 0, 0.5), clamp((t - 0.2) / 0.7, 0.0, 1.0));
    return vec4f(glare.rgb, glare.a * uniforms.opacity);
}

// CSS: mix-blend-mode: overlay
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), base)
    );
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
        let glare = glareLayer(cardUV);
        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let tap = paintSample(grid, i);
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);
            let rgb = mix(art.rgb, overlayBlend(art.rgb, glare.rgb), glare.a * cardMask);
            card += tap.z * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    return compositeCard(finalCard, box.xy, box.zw);
}
