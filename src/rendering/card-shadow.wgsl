struct Uniforms {
    resolution: vec2f,
    pointer: vec2f,
    rotation: vec2f,
    time: f32,
    dpr: f32,
    perspective: f32,
    opacity: f32,
    foilBrightness: f32,
    patternScaleX: f32,
    patternScaleY: f32,
    cosmosOffsetX: f32,
    cosmosOffsetY: f32,
    clipMode: f32,
    shinyKind: f32,
    hasMask: f32,
    viewportWidth: f32,
    _pad1: f32,
    focusGlow: vec4f,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

// Work in the unprojected card plane, in CSS pixels. CSS paints the
// shadow onto the same layer as the rounded button before rotating it.
fn cardBox(pos: vec2f, size: vec2f) -> vec4f {
    let viewport = uniforms.resolution / uniforms.dpr;
    let extent = size * viewport.y;
    let origin = floor((viewport - extent) * 0.5 + 0.5);
    let halfSize = max(floor(extent + 0.5), vec2f(1)) * 0.5;
    let center = origin + halfSize - viewport * 0.5;
    return vec4f(pos * (viewport.y * 0.5) - center * vec2f(1, -1), halfSize);
}

fn cardDistance(pos: vec2f, halfSize: vec2f) -> f32 {
    let radius = halfSize * vec2f(0.091, 0.07);
    let edge = abs(pos) - halfSize;
    let q = edge + radius;
    if (min(q.x, q.y) <= 0.0) { return max(edge.x, edge.y); }
    return (length(max(q, vec2f(0)) / radius) - 1.0) * min(radius.x, radius.y);
}

// Gaussian edge coverage. CSS box-shadow blur is twice the standard
// deviation. At a corner both edges attenuate the shadow.
fn shadowCoverage(p: vec2f, size: vec2f, blur: f32, spread: f32) -> f32 {
    let sigma = blur * 0.5;
    let edge = abs(p) - size - spread;
    let t = edge / sigma;
    let cdf = 1.0 / (1.0 + exp(clamp(t * (1.5976 + 0.070566 * t * t), vec2f(-20), vec2f(20))));
    let radius = max(0.0, min(size.x * 0.091, size.y * 0.07) + spread);
    let q = max(edge + radius, vec2f(0));
    let curve = (length(q) - radius) / sigma;
    let rounded = 1.0 / (1.0 + exp(clamp(curve * (1.5976 + 0.070566 * curve * curve), -20.0, 20.0)));
    return mix(cdf.x * cdf.y, rounded, smoothstep(0.0, sigma * 3.0, radius));
}

// Premultiplied source-over, in back-to-front order from base.css.
fn shadowOver(under: vec4f, color: vec3f, alpha: f32) -> vec4f {
    return under * (1.0 - alpha) + vec4f(color * alpha, alpha);
}

fn compositeCard(face: vec4f, pos: vec2f, size: vec2f) -> vec4f {
    if (face.a >= 1.0) { return face; }
    let focus = uniforms.focusGlow.a;
    let glow = uniforms.focusGlow.rgb;
    var shadow = vec4f(0);
    if (focus > 0.0) {
        shadow = shadowOver(shadow, glow, focus * shadowCoverage(pos, size, mix(20.0, 50.0, focus), -20.0 * focus));
    }
    let contact = shadowCoverage(pos + vec2f(0, 2.0 * (1.0 - focus)), size,
                                 mix(15.0, 40.0, focus), mix(-5.0, -30.0, focus));
    shadow = shadowOver(shadow, glow * focus, contact);
    shadow = shadowOver(shadow, vec3f(0), shadowCoverage(pos + vec2f(0, 10), size, 20.0, -5.0));
    if (focus > 0.0) {
        shadow = shadowOver(shadow, glow, focus * shadowCoverage(pos, size, mix(5.0, 12.0, focus), 2.0 * focus));
        shadow = shadowOver(shadow, vec3f(1, 0.905, 0.56), focus * shadowCoverage(pos, size, 2.0 + focus, 1.0));
        shadow = shadowOver(shadow, vec3f(1), focus * shadowCoverage(pos, size, 3.0, -1.0));
    }
    return shadowOver(shadow, face.rgb, face.a);
}
