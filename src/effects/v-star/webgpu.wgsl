@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;
@group(0) @binding(3) var foilTexture: texture_2d<f32>;
@group(0) @binding(4) var maskTexture: texture_2d<f32>;
@group(0) @binding(5) var ancientTexture: texture_2d<f32>;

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

fn beforeRadial(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let light = vec4f(0.786, 0.809, 0.814, 0.75);
    let mid = vec4f(0.488, 0.465, 0.535, 0.25);
    let dark = vec4f(0.535, 0.465, 0.523, 1.0);
    if (t < 0.45) {
        return gradientMix(light, mid, linearStep(0.0, 0.45, t));
    }
    return gradientMix(mid, dark, linearStep(0.45, 1.20, t));
}

fn glareGradient(uv: vec2f) -> vec3f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let light = vec3f(0.810, 0.945, 0.990);
    let mid = vec3f(0.612, 0.588, 0.612);
    let dark = vec3f(0.150, 0.150, 0.150);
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
        let base = stripeLayer(cardUV, bg, alpha, false, bg);
        let after = stripeLayer(cardUV, bg, alpha, true, bg);
        let before = beforeRadial(cardUV);
        let glare = applyFilter(glareGradient(cardUV), select(0.55, 0.7, hasMask), 2.0, 1.0);
        let radialMask = 0.5 * linearStep(0.0, 1.2, circleRadiusFraction(cardUV, uniforms.pointer));
        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let tap = paintSample(grid, i);
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);
            let mask = select(1.0, blendedFoil(maskTexture, tap.xy).a, hasMask);
            var front: vec3f;
            var upper: vec3f;
            if (hasMask) {
                let foil = blendedFoil(foilTexture, tap.xy);
                front = mix(base, softLightBlend(base, foil.rgb), foil.a);
                upper = mix(after, softLightBlend(after, foil.rgb), foil.a);
            } else {
                let tileSize = vec2f(0.18, 0.15);
                let ratio = vec2f(textureDimensions(ancientTexture)) / (tileSize * grid.size);
                let tile = (tap.xy - 0.5) / tileSize + 0.5;
                let foil = textureSampleLevel(ancientTexture, repeatSampler, tile, max(0.0, log2(max(ratio.x, ratio.y))));
                front = exclusionBlend(base, foil.rgb);
                upper = exclusionBlend(after, foil.rgb);
            }
            // CSS mask-composite: add uses source-over for each layer.
            let coverage = mask + (1.0 - mask) * radialMask;
            let filtered = applyFilter(upper, pfc * 0.75 + 0.5, 1.5, 1.5);
            let combined = mix(front, exclusionBlend(front, filtered), coverage);
            let group = mix(combined, hardLightBlend(combined, before.rgb), before.a * 0.8 * coverage);
            let shine = select(applyFilter(group, pfc * 0.25 + 0.35, 1.8, 1.75),
                               applyFilter(group, pfc * 0.75 + 0.25, 2.0, 1.25), hasMask);
            let lit = mix(art.rgb, hardLightBlend(art.rgb, glare), pfc * 0.75 * opacity);
            let rgb = mix(lit, colorDodgeBlend(lit, shine), coverage * opacity);
            card += tap.z * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    return compositeCard(finalCard, box.xy, box.zw);
}
