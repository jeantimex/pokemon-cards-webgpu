@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;
@group(0) @binding(3) var foilTexture: texture_2d<f32>;
@group(0) @binding(4) var maskTexture: texture_2d<f32>;
@group(0) @binding(5) var illusionTexture: texture_2d<f32>;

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
        let pfc = pointerFromCenter();
        let bg = cssBackgroundPosition();
        let alpha = radialAlpha(cardUV, bg);
        let front = shineLayer(cardUV, bg, alpha, false);
        let after = shineLayer(cardUV, bg, alpha, true);
        let glare = cardGlare(cardUV);
        let glow = glowAlpha(cardUV);
        let opacity = uniforms.opacity * cardMask;

        // Reconstruct the browser's flat artwork grid before projecting it.
        let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;
        let pixel = paintedUv(cardUV) * size - 0.5;
        let origin = floor(pixel) + 0.5;
        let f = fract(pixel);
        let footprint = vec2f(textureDimensions(cardTexture)) / size;
        let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);
        // background-size: 33% auto, centered.
        let illusion = vec2f(textureDimensions(illusionTexture));
        let fallbackSize = 0.33 * size.x * illusion / (illusion.x * size);
        let fallbackRatio = illusion / (size * fallbackSize);
        let fallbackLod = max(0.0, log2(max(fallbackRatio.x, fallbackRatio.y)));
        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));
            let weight = mix(1.0 - f, f, corner);
            let pos = (origin + corner) / size;
            let mask = select(1.0, paintCover(maskTexture, pos, size, 0.0).a, uniforms.hasMask > 0.5);
            var foil: vec4f;
            if (uniforms.hasMask > 0.5) {
                foil = blendedFoil(foilTexture, pos);
            } else {
                let tile = (pos - 0.5) / fallbackSize + 0.5;
                foil = textureSampleLevel(illusionTexture, repeatSampler, tile, fallbackLod);
            }
            let shine = combinedShine(front, after, foil, pfc, mask, glow);
            let art = textureSampleLevel(cardTexture, linearSampler, pos, lod);
            let lit = mix(art.rgb, hardLightBlend(art.rgb, glare.rgb), glare.a * opacity);
            let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * opacity);
            card += weight.x * weight.y * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    return compositeCard(finalCard, box.xy, box.zw);
}
