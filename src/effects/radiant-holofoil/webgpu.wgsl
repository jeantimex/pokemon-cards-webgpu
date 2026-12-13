struct Uniforms {
    resolution: vec2f,
    pointer: vec2f,
    rotation: vec2f,
    time: f32,
    dpr: f32,
    perspective: f32,
    opacity: f32,
    _reserved: vec2f,
    _padding: vec4f,
    glowKind: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;
@group(0) @binding(6) var trainerTexture: texture_2d<f32>;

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

fn sdRoundedRect(p: vec2f, b: vec2f, r: f32) -> f32 {
    let q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, vec2f(0.0))) - r;
}

fn getCardSize() -> vec2f {
    let cardAspect = 0.718;
    let panePadding = 48.0 * uniforms.dpr;
    let maxWidthFromHeight = 0.6;
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);
    return vec2f(cardWidth, cardWidth / cardAspect);
}

// Blend modes
fn exclusionBlend(base: vec3f, blend: vec3f) -> vec3f {
    return base + blend - 2.0 * base * blend;
}

fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {
    return min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));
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

fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {
    var c = color * brightness;
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));
    c = mix(vec3f(gray), c, saturate);
    return clamp(c, vec3f(0.0), vec3f(1.0));
}

// Each 1.2% step has a 0.01% transition, except at the repeat seam.
fn barPattern(t: f32) -> f32 {
    let bars = array<f32, 10>(0.10, 0.20, 0.35, 0.425, 0.50, 0.425, 0.35, 0.20, 0.10, 0.0);
    let pos = fract(t / 0.12) * 10.0;
    let index = min(u32(pos), 9u);
    if (index == 0u) { return bars[0]; }
    return mix(bars[index - 1u], bars[index], min(fract(pos) * 120.0, 1.0));
}

// Project the two 210% backgrounds onto the CSS gradient axes in card pixels.
fn crissCrossPattern(uv: vec2f) -> f32 {
    let pos = 0.5 + (uniforms.pointer - 0.5) * vec2f(0.26, 0.34) * 1.5;
    let layer = (uv + 1.1 * pos) / 2.1;
    let weights = vec2f(0.718, 1.0) / 1.718;
    return min(barPattern(dot(vec2f(layer.x, 1.0-layer.y), weights)),
               barPattern(dot(1.0-layer, weights)));
}

fn ellipseFraction(uv: vec2f) -> f32 {
    let center = uniforms.pointer * 0.5 + 0.25;
    return length((uv - center) / max(center, 1.0-center)) / sqrt(2.0);
}

// Type-specific --card-glow colors from base.css.
fn cardGlow() -> vec3f {
    switch u32(uniforms.glowKind) {
        case 1u: { return vec3f(0.922, 0.358, 0.258); }
        case 2u: { return vec3f(0.675, 0.32, 0.84); }
        case 3u: { return vec3f(0.64, 0.752, 0.76); }
        default: { return vec3f(0.8, 1, 0.983); }
    }
}

fn rainbowGradient(uv: vec2f) -> vec3f {
    let size = getCardSize() * uniforms.resolution.y / uniforms.dpr;
    let pos = 0.5 - (uniforms.pointer.x - 0.5) * 0.26 * 2.5;
    let axis = vec2f(sin(radians(55.0)), cos(radians(55.0)));
    let pixels = dot(vec2f(uv.x + 3.0 * pos, 1.0 - uv.y) * size, axis);
    let stops = array<vec3f, 6>(vec3f(0.9925, 0.722, 0.7075), vec3f(0.68, 0.856, 1),
        vec3f(1, 0.845, 0.7), vec3f(0.72, 1, 0.907), vec3f(0.992, 0.748, 0.956),
        vec3f(0.708, 0.955, 0.993));
    let t = fract((pixels / 200.0 - 1.0) / 6.0) * 6.0;
    return mix(stops[u32(t) % 6u], stops[(u32(t) + 1u) % 6u], fract(t));
}

// Check if UV is within artwork clip area (--clip: inset(9.85% 8% 52.85% 8%))
fn isInArtworkArea(uv: vec2f) -> f32 {
    let top = 0.0985;
    let right = 0.08;
    let bottom = 0.5285;
    let left = 0.08;

    let inX = step(left, uv.x) * step(uv.x, 1.0 - right);
    let inY = step(top, uv.y) * step(uv.y, 1.0 - bottom);

    return inX * inY;
}

// The parent shine uses inset(2.8% 4% round 2.55% / 1.5%).
fn insideShine(uv: vec2f) -> bool {
    let radius = vec2f(0.0255, 0.015);
    let corner = max(abs(uv - 0.5) - vec2f(0.46, 0.472) + radius, vec2f(0));
    return length(corner / radius) <= 1.0;
}

// The opaque glitter covers a translucent radial background. CSS color-dodge
// blends only where the background has coverage.
fn glitterBackdrop(uv: vec2f) -> vec4f {
    let t = ellipseFraction((uv - 0.5) / 3.5 + 0.5);
    let mid = vec4f(0.2, 0.2, 0.2, 0.9);
    if (t < 0.2) {
        return gradientMix(vec4f(0.58, 0.58, 0.58, 0.8), mid, clamp((t - 0.1) / 0.1, 0.0, 1.0));
    }
    return gradientMix(mid, vec4f(0.2, 0.2, 0.2, 0.5), clamp((t - 0.2) / 0.3, 0.0, 1.0));
}

@fragment
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {
    let cardSize = getCardSize();
    let cornerRadius = 0.04;
    let pxToLocal = 2.0 * uniforms.dpr / uniforms.resolution.y;

    let dist = sdRoundedRect(localPos, cardSize, cornerRadius);

    // Shadow
    let shadowOffset = 22.0 * pxToLocal;
    let shadowBlur = 34.0 * pxToLocal;
    let shadowSpread = -7.0 * pxToLocal;
    let shadowPos = localPos - vec2f(0.0, -shadowOffset);
    let shadowSize = cardSize + vec2f(shadowSpread);
    let shadowRadius = max(cornerRadius + shadowSpread, 0.0);
    let shadowDist = sdRoundedRect(shadowPos, shadowSize, shadowRadius);
    let shadowAlpha = 1.0 - smoothstep(-shadowBlur, shadowBlur, shadowDist);
    let shadowColor = vec4f(0.0, 0.0, 0.0, shadowAlpha);

    let cardUV = vec2f(
        (localPos.x / (cardSize.x * 2.0)) + 0.5,
        0.5 - (localPos.y / (cardSize.y * 2.0))
    );

    let cardMask = 1.0 - smoothstep(-0.002, 0.002, dist);
    var card: vec4f;
    if (uniforms.opacity == 0.0) {
        card = sampleCard(cardUV);
    } else {
        let opacity = uniforms.opacity * cardMask;
        let glare = gradientMix(vec4f(1, 1, 1, 0.33), vec4f(0.25, 0.25, 0.25, 1),
                                circleRadiusFraction(cardUV, uniforms.pointer) / 1.1);
        let glareRgb = applyFilter(glare.rgb, 0.92, 1.35, 1.0);
        let radial = mix(vec3f(0.95), cardGlow(), clamp((ellipseFraction(cardUV) - 0.2) / 1.1, 0.0, 1.0));
        let backdrop = glitterBackdrop(cardUV);
        let rainbow = rainbowGradient(cardUV);

        // Reconstruct the browser's flat artwork grid before projecting it.
        let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;
        let pixel = paintedUv(cardUV) * size - 0.5;
        let origin = floor(pixel) + 0.5;
        let f = fract(pixel);
        let footprint = vec2f(textureDimensions(cardTexture)) / size;
        let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);
        // CSS centers both tiles. The artwork texture keeps its aspect ratio.
        let dims = vec2f(textureDimensions(trainerTexture));
        let tile = dims * (0.25 * size.x / dims.x);
        let foilLod = max(0.0, log2(dims.x / tile.x));
        let glitterSize = size * 0.15;
        let ratio = vec2f(textureDimensions(glitterTexture)) / glitterSize;
        // Preserve fine highlights through the second bilinear filter at projection.
        let glitterLod = max(0.0, log2(min(ratio.x, ratio.y)) - 1.5);

        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));
            let weight = mix(1.0 - f, f, corner);
            let pos = origin + corner;
            let point = pos / size;
            let art = textureSampleLevel(cardTexture, linearSampler, point, lod);
            var rgb = mix(art.rgb, hardLightBlend(art.rgb, glareRgb), glare.a * opacity);
            if (insideShine(point)) {
                var shine = exclusionBlend(vec3f(crissCrossPattern(point)), radial);
                let centered = pos - size * 0.5;
                if (isInArtworkArea(point) > 0.0) {
                    let foil = textureSampleLevel(trainerTexture, repeatSampler, centered / tile + 0.5, foilLod);
                    let artwork = applyFilter(abs(rainbow - foil.rgb), 0.52, 2.6, 1.8);
                    shine = colorDodgeBlend(shine, artwork);
                }

                // ::before has z-index 2 and overlays the artwork-only ::after.
                let glitterUv = centered / glitterSize + 0.5;
                let glitter = textureSampleLevel(glitterTexture, repeatSampler, glitterUv, glitterLod).rgb;
                let grain = mix(glitter, colorDodgeBlend(backdrop.rgb, glitter), backdrop.a);
                let overlay = applyFilter(grain, 0.56, 1.75, 0.45);
                shine = applyFilter(overlayBlend(shine, overlay), 0.44, 1.85, 1.5);
                rgb = mix(rgb, colorDodgeBlend(rgb, shine), opacity);
            }
            card += weight.x * weight.y * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    let finalColor = vec4f(
        mix(shadowColor.rgb, finalCard.rgb, finalCard.a),
        max(shadowColor.a, finalCard.a)
    );

    if (finalColor.a <= 0.0) { discard; }
    return finalColor;
}
