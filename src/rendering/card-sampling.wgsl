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

// CSS rasterizes the flat card before tilting. Reconstruct its four neighboring
// pixels and interpolate after the nonlinear glare and shine blends.
struct PaintGrid {
    size: vec2f,
    origin: vec2f,
    fraction: vec2f,
    lod: f32,
};

fn paintGrid(uv: vec2f) -> PaintGrid {
    let size = max(vec2f(1), floor(getCardSize() * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr);
    let pixel = paintedUv(uv) * size - 0.5;
    let footprint = vec2f(textureDimensions(cardTexture)) / size;
    // The final projection adds another bilinear filter.
    let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);
    return PaintGrid(size, floor(pixel) + 0.5, fract(pixel), lod);
}

fn paintSample(grid: PaintGrid, i: u32) -> vec3f {
    let corner = vec2f(f32(i & 1u), f32(i >> 1u));
    let weight = mix(1.0 - grid.fraction, grid.fraction, corner);
    return vec3f((grid.origin + corner) / grid.size, weight.x * weight.y);
}

// Center a cover-sized image on the same pixel grid. The bias preserves
// high-frequency etching through the subsequent projection.
fn paintCover(tex: texture_2d<f32>, uv: vec2f, size: vec2f, bias: f32) -> vec4f {
    let dims = vec2f(textureDimensions(tex));
    let layoutSize = getCardSize() * uniforms.resolution.y;
    let ratio = layoutSize / dims;
    let scale = max(ratio.x, ratio.y);
    let cover = dims * scale;
    let origin = (layoutSize - cover) * 0.5;
    let lod = max(0.0, -log2(scale) - bias);
    return textureSampleLevel(tex, linearSampler, (uv * size - origin) / cover, lod);
}

// A foil in a blended background is aligned to the center of the
// rasterized box. Its parent mask is painted in layout coordinates.
fn blendedFoil(tex: texture_2d<f32>, uv: vec2f) -> vec4f {
    let ratio = getCardSize() * uniforms.resolution.y / vec2f(textureDimensions(tex));
    let scale = max(ratio.x, ratio.y);
    let pos = (uv - 0.5) * ratio / scale + 0.5;
    return textureSampleLevel(tex, linearSampler, pos, max(0.0, -log2(scale) - 1.0));
}

// Repeating CSS backgrounds retain fractional layout dimensions. Chromium
// scales from the original image into a rounded, power-of-two reduced tile,
// then interpolates that tile. A recursive mip chain loses isolated grains.
fn paintTile(tex: texture_2d<f32>, uv: vec2f, fraction: f32) -> vec3f {
    let dims = vec2f(textureDimensions(tex));
    let ratio = dims / (getCardSize() * uniforms.resolution.y * fraction);
    let level = max(0.0, floor(log2(min(ratio.x, ratio.y))));
    let size = ceil(dims / exp2(level));
    let pixel = uv * size - 0.5;
    let origin = floor(pixel) + 0.5;
    let f = fract(pixel);
    let a = textureSampleLevel(tex, repeatSampler, origin / size, 0.0).rgb;
    let b = textureSampleLevel(tex, repeatSampler, (origin + vec2f(1, 0)) / size, 0.0).rgb;
    let c = textureSampleLevel(tex, repeatSampler, (origin + vec2f(0, 1)) / size, 0.0).rgb;
    let d = textureSampleLevel(tex, repeatSampler, (origin + 1.0) / size, 0.0).rgb;
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// Glare pseudo-elements use the default mask-position (top left).
fn glareMask(tex: texture_2d<f32>, uv: vec2f) -> f32 {
    let dims = vec2f(textureDimensions(tex));
    let ratio = getCardSize() * uniforms.resolution.y / dims;
    let scale = max(ratio.x, ratio.y);
    return textureSampleLevel(tex, linearSampler, uv * (getCardSize() * uniforms.resolution.y) / (dims * scale), max(0.0, -log2(scale) - 1.0)).a;
}
