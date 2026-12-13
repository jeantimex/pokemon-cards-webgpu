@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;
@group(0) @binding(3) var foilTexture: texture_2d<f32>;
@group(0) @binding(4) var maskTexture: texture_2d<f32>;
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;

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

fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), blend)
    );
}

fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), base)
    );
}

fn multiplyBlend(base: vec3f, blend: vec3f) -> vec3f {
    return base * blend;
}

fn lightenBlend(base: vec3f, blend: vec3f) -> vec3f {
    return max(base, blend);
}

fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));
}

fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {
    var c = color * brightness;
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));
    c = mix(vec3f(gray), c, saturate);
    return clamp(c, vec3f(0.0), vec3f(1.0));
}

const SUNPILLAR_1: vec3f = vec3f(1.0, 0.478, 0.46);
const SUNPILLAR_4: vec3f = vec3f(0.52, 1.0, 0.968);
const SUNPILLAR_5: vec3f = vec3f(0.48, 0.584, 1.0);
const SUNPILLAR_6: vec3f = vec3f(0.847, 0.46, 1.0);

fn secretConicGradient(uv: vec2f) -> vec3f {
    // CSS conic gradients start at twelve o'clock and rotate clockwise.
    let delta = (uv - 0.5) * getCardSize();
    let t = fract(atan2(delta.x, -delta.y) / 6.28318531);

    if (t < 0.25) {
        return mix(SUNPILLAR_4, SUNPILLAR_5, t * 4.0);
    }
    if (t < 0.5) {
        return mix(SUNPILLAR_5, SUNPILLAR_6, (t - 0.25) * 4.0);
    }
    if (t < 0.75) {
        return mix(SUNPILLAR_6, SUNPILLAR_1, (t - 0.5) * 4.0);
    }
    return mix(SUNPILLAR_1, SUNPILLAR_4, (t - 0.75) * 4.0);
}

// CSS radial-gradient uses LINEAR interpolation between color stops
fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

fn baseRadialGradient(uv: vec2f) -> vec4f {
    // CSS: radial-gradient(farthest-corner circle at pointer, hsla(150,0%,0%,.98) 10%, hsla(0,0%,95%,.15) 90%)
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let dark = vec4f(0.0, 0.0, 0.0, 0.98);
    let pale = vec4f(0.95, 0.95, 0.95, 0.15);
    let s = linearStep(0.10, 0.90, t);
    return gradientMix(dark, pale, s);
}

fn beforeRadialGradient(uv: vec2f) -> vec4f {
    // CSS: radial-gradient(farthest-corner circle at pointer, hsla(10,20%,90%,0.95) 10%, hsl(0,0%,0%) 70%)
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let pale = vec4f(0.918, 0.882, 0.863, 0.95);
    let black = vec4f(0.0, 0.0, 0.0, 1.0);
    let s = linearStep(0.10, 0.70, t);
    return gradientMix(pale, black, s);
}

fn glareGradient(uv: vec2f) -> vec4f {
    // CSS: radial-gradient(farthest-corner circle at pointer, hsla(45,8%,80%,0.3) 0%, hsl(22,15%,12%) 180%)
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let light = vec4f(0.812, 0.807, 0.788, 0.30);
    let dark = vec4f(0.138, 0.116, 0.102, 1.0);
    let s = linearStep(0.0, 1.8, t);
    if (uniforms.shinyKind > 0.5) {
        return gradientMix(vec4f(1, 0.967, 0.9, 0.2), vec4f(0.06, 0.053, 0.04, 1),
                           linearStep(0.1, 1.8, t));
    }
    return gradientMix(light, dark, s);
}

fn goldLinearGradient(uv: vec2f) -> vec3f {
    let size = getCardSize();
    let t = dot(vec2f(uv.x, 1.0 - uv.y), size) / (size.x + size.y);
    return mix(vec3f(0.975, 0.7533, 0.025), vec3f(1.0, 0.9173, 0.38), t);
}

fn luminosityBlend(base: vec3f, blend: vec3f) -> vec3f {
    // CSS SetLum and ClipColor preserve hue when a channel goes out of gamut.
    let weights = vec3f(0.30, 0.59, 0.11);
    let lum = dot(blend, weights);
    let c = base + (lum - dot(base, weights));
    let low = min(c.r, min(c.g, c.b));
    let high = max(c.r, max(c.g, c.b));
    if (low < 0.0) { return lum + (c - lum) * lum / (lum - low); }
    if (high > 1.0) { return lum + (c - lum) * (1.0-lum) / (high-lum); }
    return c;
}

// Trainer Gallery gold has an unmasked exclusion layer and a six-color cone.
fn galleryGold(pos: vec2f, shifted: vec2f, foil: vec3f, a: vec3f, b: vec3f, moving: vec3f, pfc: f32) -> vec3f {
    let t = circleRadiusFraction(pos, uniforms.pointer);
    let mid = vec4f(0.756, 0.844, 0.84, 0.1);
    let wash = gradientMix(gradientMix(vec4f(0.078, 0.122, 0.102, 1), mid, linearStep(0.1, 0.5, t)),
                           vec4f(0.95, 0.95, 0.95, 0.98), linearStep(0.5, 0.9, t));
    let gold = goldLinearGradient(pos);
    let color = mix(gold, luminosityBlend(wash.rgb, gold), wash.a);
    let base = softLightBlend(min(color, b), a);
    let radial = gradientMix(gradientMix(vec4f(0.92, 0.913, 0.88, 0.95), vec4f(0.711, 0.549, 0.646, 0.5),
                                        linearStep(0.1, 0.5, t)), vec4f(0, 0, 0, 1), linearStep(0.5, 0.9, t));
    let burn = 1.0 - min(vec3f(1), (1.0 - radial.rgb) / max(foil, vec3f(0.0001)));
    let before = mix(foil, burn, radial.a);
    let excluded = base + before - 2.0 * base * before;
    let colors = array<vec3f, 7>(vec3f(0.659, 1, 0.38), SUNPILLAR_4, SUNPILLAR_5, SUNPILLAR_6,
                                  SUNPILLAR_1, vec3f(1, 0.928, 0.38), vec3f(0.659, 1, 0.38));
    let delta = (fract(shifted) - 0.5) * getCardSize();
    let sector = fract(atan2(delta.x, -delta.y) / 6.28318531) * 6.0;
    let i = min(u32(sector), 5u);
    let cone = mix(colors[i], colors[i+1u], fract(sector));
    return softLightBlend(excluded, applyFilter(luminosityBlend(cone, moving), pfc * 0.5 + 0.6, 2.0, 3.0));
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
        let pfc = min(1.0, length(uniforms.pointer - 0.5) * 2.0);
        let gallery = uniforms.shinyKind > 0.5;
        let shift = (uniforms.pointer * 2.0 - 1.0) * uniforms.dpr / grid.size;
        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let tap = paintSample(grid, i);
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);
            let pos = tap.xy;
            let tileUv = pos * grid.size / (cardSize * uniforms.resolution.y);
            let foil = blendedFoil(foilTexture, pos).rgb;
            let mask = select(1.0, paintCover(maskTexture, pos, grid.size, 0.0).a, uniforms.hasMask > 0.5 && !gallery);
            let anchor = vec2f(select(0.45, 0.4, gallery), 0.45);
            let a = paintTile(glitterTexture, tileUv * 4.0 - anchor * 3.0, 0.25);
            let b = paintTile(glitterTexture, tileUv * 4.0 - 1.65, 0.25);
            let moving = paintTile(glitterTexture, (tileUv + shift) * 4.0 - 1.5, 0.25);
            var shine: vec3f;
            if (gallery) {
                shine = galleryGold(pos, pos + shift, foil, a, b, moving, pfc);
            } else {
                let radial = baseRadialGradient(pos);
                let cone = secretConicGradient(pos);
                let base = mix(cone, overlayBlend(radial.rgb, cone), radial.a);
                shine = softLightBlend(hardLightBlend(base, b), a);
                let gold = beforeRadialGradient(pos).rgb * goldLinearGradient(pos);
                let before = applyFilter(hardLightBlend(gold, foil), 1.25, 1.25, 0.35);
                shine = mix(shine, lightenBlend(shine, before), 0.8);
                let after = applyFilter(moving, pfc * 0.6 + 0.6, 1.5, 1.0);
                shine = applyFilter(overlayBlend(shine, after), 0.4 + pfc * 0.2, 1.0, 2.7);
            }
            let glare = glareGradient(pos);
            let light = select(applyFilter(glare.rgb, 1.3, 1.5, 1.0), glare.rgb, gallery);
            let lit = mix(art.rgb, hardLightBlend(art.rgb, light), glare.a * uniforms.opacity);
            let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * uniforms.opacity);
            card += tap.z * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    return compositeCard(finalCard, box.xy, box.zw);
}
