// Trainer Gallery V shares the Full Art foil shader and inherits the
// regular V radial gradient, with a lower hard-light opacity.
fn glareGradient(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let white = vec4f(1.0, 1.0, 1.0, 1.0);
    let grayish = vec4f(0.5262, 0.54, 0.5538, 0.33);
    let dark = vec4f(0.2, 0.2, 0.2, 0.9);
    if (t < 0.45) {
        return gradientMix(white, grayish, linearStep(0.0, 0.45, t));
    }
    return gradientMix(grayish, dark, linearStep(0.45, 1.30, t));
}

fn cardGlare(uv: vec2f) -> vec4f {
    let glare = glareGradient(uv);
    return vec4f(applyFilter(glare.rgb, 0.9, 1.75, 1.0), glare.a * 0.4);
}

// The rare ultra ::before selector does not apply to Trainer Gallery V.
fn glowAlpha(uv: vec2f) -> f32 {
    return 0.0;
}
