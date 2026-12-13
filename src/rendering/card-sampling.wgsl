// Let the sampler wrap continuous coordinates. Wrapping with fract() before
// sampling creates derivative spikes and picks the wrong mip at tile seams.
@group(0) @binding(8) var repeatSampler: sampler;

// CSS paints the image into a CSS-pixel-aligned rectangle before the card tilts.
fn paintedUv(uv: vec2f) -> vec2f {
    let size = getCardSize() * uniforms.resolution.y / uniforms.dpr;
    let origin = (uniforms.resolution / uniforms.dpr - size) * 0.5;
    return (uv * size + origin - floor(origin + 0.5)) / max(floor(size + 0.5), vec2f(1.0));
}

fn sampleCard(uv: vec2f) -> vec4f {
    return textureSample(cardTexture, linearSampler, paintedUv(uv));
}

// Centered background-size: cover crops the longer axis of the foil and mask.
fn sampleCover(tex: texture_2d<f32>, uv: vec2f) -> vec4f {
    let ratio = getCardSize() / vec2f(textureDimensions(tex));
    let scale = ratio / max(ratio.x, ratio.y);
    return textureSample(tex, linearSampler, (paintedUv(uv) - 0.5) * scale + 0.5);
}

// A CSS circle is round in display pixels, not in normalized card coordinates.
fn circleRadiusFraction(uv: vec2f, center: vec2f) -> f32 {
    let size = getCardSize();
    return length((uv - center) * size) / length(max(center, 1.0 - center) * size);
}

// CSS interpolates color stops with premultiplied alpha.
fn gradientMix(a: vec4f, b: vec4f, t: f32) -> vec4f {
    let alpha = mix(a.a, b.a, t);
    return vec4f(mix(a.rgb * a.a, b.rgb * b.a, t) / max(alpha, 0.00001), alpha);
}
