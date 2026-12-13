@group(0) @binding(0) var linearSampler: sampler;
@group(0) @binding(1) var source: texture_2d<f32>;

struct Vertex {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
};

@vertex
fn vertexMain(@builtin(vertex_index) i: u32) -> Vertex {
    let uv = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
    return Vertex(vec4f(uv * vec2f(2, -2) + vec2f(-1, 1), 0, 1), uv);
}

override gallery: bool = false;

// Match the browser's integer box reduction. An odd axis needs three texels
// with weights 1:2:1 so the last row or column contributes at the same phase.
fn reduceArtwork(pos: vec2u) -> vec4f {
    let size = textureDimensions(source);
    let odd = size % vec2u(2);
    var sum = vec4f(0.0);
    for (var y = 0u; y < 2u + odd.y; y++) {
        for (var x = 0u; x < 2u + odd.x; x++) {
            let coord = min(2u * pos + vec2u(x, y), size - 1u);
            let weight = select(vec2u(1), 1u + odd, vec2u(x, y) == vec2u(1));
            sum += round(textureLoad(source, coord, 0) * 255.0) * f32(weight.x * weight.y);
        }
    }
    return floor(sum / f32(4u << (odd.x + odd.y))) / 255.0;
}

@fragment
fn fragmentMain(input: Vertex) -> @location(0) vec4f {
    if (gallery) { return reduceArtwork(vec2u(input.position.xy)); }
    return textureSampleLevel(source, linearSampler, input.uv, 0.0);
}
