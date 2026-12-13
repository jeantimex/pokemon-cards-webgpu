fn glareGradient(uv: vec2f) -> vec3f {
    let size = vec2f(1.2, 1.5);
    let layerUv = backgroundSampleUv(uv, size, vec2f(0.5, 0.5));
    let box = getCardSize() * size;
    let farthest = max(uniforms.pointer, 1.0 - uniforms.pointer);
    let t = length((layerUv - uniforms.pointer) * box) / length(farthest * box);

    let light = vec3f(0.750, 0.750, 0.750);
    let mid = vec3f(0.332, 0.356, 0.367);
    let dark = vec3f(0.140, 0.060, 0.113);
    if (t < 0.60) {
        return mix(light, mid, linearStep(0.05, 0.60, t));
    }
    return mix(mid, dark, linearStep(0.60, 1.50, t));
}

fn cardGlare(uv: vec2f) -> vec4f {
    return vec4f(applyFilter(glareGradient(uv), 1.0, 1.2, 1.0), 0.75);
}

fn glowAlpha(uv: vec2f) -> f32 {
    return (1.0 - linearStep(0.0, 0.4, circleRadiusFraction(uv, uniforms.pointer))) * 0.75;
}
