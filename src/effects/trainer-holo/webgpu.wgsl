@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;
@group(0) @binding(3) var foilTexture: texture_2d<f32>;
@group(0) @binding(4) var maskTexture: texture_2d<f32>;
@group(0) @binding(5) var trainerBgTexture: texture_2d<f32>;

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

fn colorBurnBlend(base: vec3f, blend: vec3f) -> vec3f {
    let burned = 1.0 - min((vec3f(1.0) - base) / max(blend, vec3f(0.0001)), vec3f(1.0));
    return select(burned, vec3f(0.0), blend <= vec3f(0.0));
}

fn beforeGlowAlpha(uv: vec2f) -> f32 {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    return (1.0 - linearStep(0.0, 0.8, t)) * 0.5;
}

// Supporter glare: v-full-art radial colors in a 170% x 170% centered layer,
// multiply blend with brightness(1.5) contrast(1.4).
fn glareColor(uv: vec2f) -> vec3f {
    let size = vec2f(1.7, 1.7);
    let layerUv = backgroundSampleUv(uv, size, vec2f(0.5, 0.5));
    let boxAspect = vec2f(0.718, 1.0) * size;
    let d = length((layerUv - uniforms.pointer) * boxAspect);
    let c0 = abs(vec2f(0.0, 0.0) - uniforms.pointer) * boxAspect;
    let c1 = abs(vec2f(1.0, 0.0) - uniforms.pointer) * boxAspect;
    let c2 = abs(vec2f(0.0, 1.0) - uniforms.pointer) * boxAspect;
    let c3 = abs(vec2f(1.0, 1.0) - uniforms.pointer) * boxAspect;
    let farthest = max(max(length(c0), length(c1)), max(length(c2), length(c3)));
    let t = d / max(farthest, 0.001);

    let light = vec3f(0.750, 0.750, 0.750);
    let mid = vec3f(0.332, 0.356, 0.367);
    let dark = vec3f(0.140, 0.060, 0.113);
    if (t < 0.60) {
        return mix(light, mid, linearStep(0.05, 0.60, t));
    }
    return mix(mid, dark, linearStep(0.60, 1.50, t));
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
        let opacity = uniforms.opacity * cardMask;
        let hasMask = uniforms.hasMask > 0.5;
        let pfc = pointerFromCenter();
        let bg = cssBackgroundPosition();
        let alpha = radialAlpha(cardUV, bg);
        let base = shineLayer(cardUV, bg, alpha, false);
        let after = shineLayer(cardUV, bg, alpha, true);
        let glow = beforeGlowAlpha(cardUV);
        let glare = applyFilter(glareColor(cardUV), 1.5, 1.4, 1.0);
        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let tap = paintSample(grid, i);
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);
            let mask = select(1.0, paintCover(maskTexture, tap.xy, grid.size, 0.0).a, hasMask);
            var front: vec3f;
            var upper: vec3f;
            if (hasMask) {
                let foil = blendedFoil(foilTexture, tap.xy);
                front = mix(base, softLightBlend(base, foil.rgb), foil.a);
                upper = mix(after, softLightBlend(after, foil.rgb), foil.a);
            } else {
                let dims = vec2f(textureDimensions(trainerBgTexture));
                let scale = grid.size.x * 0.2 / dims.x;
                let tile = (tap.xy - 0.5) * grid.size / (scale * dims) + 0.5;
                let foil = textureSampleLevel(trainerBgTexture, repeatSampler, tile, max(0.0, -log2(scale)));
                front = colorBurnBlend(base, foil.rgb);
                upper = colorBurnBlend(after, foil.rgb);
            }
            let filtered = select(applyFilter(upper, pfc * 0.05 + 0.6, 1.5, 1.2),
                                  applyFilter(upper, pfc * 0.4 + 0.85, 2.0, 0.5), hasMask);
            let combined = mix(front, exclusionBlend(front, filtered), mask);
            let group = mix(combined, vec3f(1), glow);
            let shine = select(applyFilter(group, pfc * 0.05 + 0.6, 1.5, 1.2),
                               applyFilter(group, pfc * 0.05 + 0.8, 1.75, 1.2), hasMask);
            let lit = mix(art.rgb, art.rgb * glare, 0.75 * opacity);
            let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * opacity);
            card += tap.z * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    return compositeCard(finalCard, box.xy, box.zw);
}
