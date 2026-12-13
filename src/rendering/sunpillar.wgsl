fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

fn pointerFromCenter() -> f32 {
    return clamp(length(uniforms.pointer - vec2f(0.5)) / 0.5, 0.0, 1.0);
}

fn cssBackgroundPosition() -> vec2f {
    return vec2f(
        mix(0.37, 0.63, uniforms.pointer.x),
        mix(0.33, 0.67, uniforms.pointer.y)
    );
}

fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {
    let origin = (vec2f(1.0) - size) * pos;
    return (uv - origin) / size;
}

// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise),
// box is the background layer's dimensions (only the aspect matters).
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {
    let a = radians(angleDeg);
    let dir = vec2f(sin(a), -cos(a));
    let p = (layerUv - vec2f(0.5)) * box;
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;
    return dot(p, dir) / lineLength + 0.5;
}

fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), blend)
    );
}

fn softLightChannel(base: f32, blend: f32) -> f32 {
    let low = base - (1.0 - 2.0 * blend) * base * (1.0 - base);
    let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(max(base, 0.0)), base > 0.25);
    let high = base + (2.0 * blend - 1.0) * (d - base);
    return mix(low, high, step(0.5, blend));
}

fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {
    return vec3f(
        softLightChannel(base.r, blend.r),
        softLightChannel(base.g, blend.g),
        softLightChannel(base.b, blend.b)
    );
}

fn exclusionBlend(base: vec3f, blend: vec3f) -> vec3f {
    return base + blend - 2.0 * base * blend;
}

fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));
}

// CSS hue preserves the backdrop's luminosity and channel range.
fn hueBlend(base: vec3f, hue: vec3f) -> vec3f {
    let weights = vec3f(0.30, 0.59, 0.11);
    let lum = dot(base, weights);
    let saturation = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));
    let delta = hue - dot(hue, weights);
    let lo = min(delta.r, min(delta.g, delta.b));
    let hi = max(delta.r, max(delta.g, delta.b));
    let scale = saturation / max(hi - lo, 0.00001);
    let limit = min(lum / max(-lo, 0.00001), (1.0 - lum) / max(hi, 0.00001));
    return lum + delta * min(scale, limit);
}

fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {
    var c = color * brightness;
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));
    c = mix(vec3f(gray), c, saturate);
    return clamp(c, vec3f(0.0), vec3f(1.0));
}

fn alphaOver(bottom: vec4f, top: vec4f) -> vec4f {
    let a = top.a + bottom.a * (1.0 - top.a);
    let rgb = (top.rgb * top.a + bottom.rgb * bottom.a * (1.0 - top.a)) / max(a, 0.0001);
    return vec4f(rgb, a);
}

// Six 5% intervals from the first stop at 5% to its repeat at 35%.
// The shared CSS moves purple to the first stop on ::after.
fn sunpillar(tRaw: f32, afterLayer: bool) -> vec3f {
    let colors = array<vec3f, 6>(
        vec3f(1.0, 0.478, 0.46), vec3f(1.0, 0.928, 0.38),
        vec3f(0.659, 1.0, 0.38), vec3f(0.52, 1.0, 0.968),
        vec3f(0.48, 0.584, 1.0), vec3f(0.847, 0.46, 1.0)
    );
    let t = fract((tRaw - select(0.05, 0.10, afterLayer)) / 0.30) * 6.0;
    let idx = i32(floor(t));
    let f = fract(t);
    return mix(colors[idx % 6], colors[(idx + 1) % 6], f);
}

// 133deg repeating stripe, projected in the layer's px box so both the
// front and :after layers render parallel beams (only spacing differs).
fn diagonalStripeColor(layerUv: vec2f, box: vec2f) -> vec3f {
    let t = cssLinearGradientT(layerUv, 133.0, box) % 0.12;
    let dark = vec3f(14, 21, 46) / 255.0;
    let gray = vec3f(0.56, 0.64, 0.64);
    let cyan = vec3f(0.5614, 0.7586, 0.7586);
    if (t < 0.038) { return mix(dark, gray, t / 0.038); }
    if (t < 0.045) { return mix(gray, cyan, (t - 0.038) / 0.007); }
    if (t < 0.052) { return mix(cyan, gray, (t - 0.045) / 0.007); }
    if (t < 0.100) { return mix(gray, dark, (t - 0.052) / 0.048); }
    return dark;
}

// Both shine backgrounds use the same 200% wide radial gradient.
fn radialAlpha(uv: vec2f, bg: vec2f) -> f32 {
    let size = vec2f(2.0, 1.0);
    let delta = backgroundSampleUv(uv, size, bg) - uniforms.pointer;
    let box = getCardSize() * size;
    let t = length(delta * box) / length(max(uniforms.pointer, 1.0 - uniforms.pointer) * box);
    return 0.1 + 0.05 * linearStep(0.12, 0.20, t) + 0.10 * linearStep(0.20, 1.20, t);
}

fn stripeLayer(uv: vec2f, bg: vec2f, alpha: f32, after: bool, diagonalPos: vec2f) -> vec3f {
    let sunSize = vec2f(2.0, select(7.0, 4.0, after));
    let sun = sunpillar(1.0 - backgroundSampleUv(uv, sunSize, vec2f(0.0, bg.y)).y, after);
    let size = vec2f(select(3.0, 1.95, after), 1.0);
    // The negative position of ::after exposes part of the preceding tile.
    let tile = fract(backgroundSampleUv(uv, size, select(diagonalPos, -diagonalPos, after)));
    let stripe = diagonalStripeColor(tile, getCardSize() * size);
    let diagonal = mix(stripe, hardLightBlend(vec3f(0), stripe), alpha);
    return hueBlend(diagonal, sun);
}

fn shineLayer(uv: vec2f, bg: vec2f, alpha: f32, after: bool) -> vec3f {
    return stripeLayer(uv, bg, alpha, after, vec2f(bg.x + bg.y * 0.2, bg.y));
}

// The parent mask clips the exclusion layer and any white glow.
fn combinedShine(front: vec3f, after: vec3f, foil: vec4f, pfc: f32, mask: f32, glow: f32) -> vec3f {
    if (uniforms.hasMask < 0.5) {
        let base = exclusionBlend(front, foil.rgb);
        let upper = applyFilter(exclusionBlend(after, foil.rgb), pfc * 0.5 + 0.8, 1.6, 1.4);
        return applyFilter(exclusionBlend(base, upper), pfc * 0.3 + 0.35, 2.0, 1.5);
    }
    let base = mix(front, softLightBlend(front, foil.rgb), foil.a);
    let upper = mix(after, softLightBlend(after, foil.rgb), foil.a);
    let filtered = applyFilter(upper, pfc * 0.4 + 0.8, 1.5, 1.25);
    let combined = mix(base, exclusionBlend(base, filtered), mask);
    let highlighted = mix(combined, min(2.0 * combined, vec3f(1)), glow);
    return applyFilter(highlighted, pfc * 0.4 + 0.4, 1.4, 2.25);
}
