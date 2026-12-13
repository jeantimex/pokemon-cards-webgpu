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
    c = (c - 0.5) * contrast + 0.5;
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));
    c = mix(vec3f(gray), c, saturate);
    return clamp(c, vec3f(0.0), vec3f(1.0));
}

// Grayscale bar pattern for criss-cross effect
// Creates stepped gradient: 10% -> 20% -> 35% -> 42.5% -> 50% -> 42.5% -> 35% -> 20% -> 10% -> 0%
fn barPattern(t: f32) -> f32 {
    let barwidth = 0.012; // 1.2%
    let cycleLen = barwidth * 10.0;
    let pos = fract(t / cycleLen) * 10.0;

    // Step function matching CSS gradient stops
    if (pos < 1.0) { return 0.10; }
    if (pos < 2.0) { return 0.20; }
    if (pos < 3.0) { return 0.35; }
    if (pos < 4.0) { return 0.425; }
    if (pos < 5.0) { return 0.50; }
    if (pos < 6.0) { return 0.425; }
    if (pos < 7.0) { return 0.35; }
    if (pos < 8.0) { return 0.20; }
    if (pos < 9.0) { return 0.10; }
    return 0.0;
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
    return mix(stops[u32(t)], stops[(u32(t)+1u)%6u], fract(t));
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

    let textureColor = sampleCard(cardUV);
    let cardMask = 1.0 - smoothstep(-0.002, 0.002, dist);

    let radial = mix(vec3f(0.95), cardGlow(), clamp((ellipseFraction(cardUV)-0.2)/1.1, 0.0, 1.0));
    var shine = exclusionBlend(vec3f(crissCrossPattern(cardUV)), radial);

    // Radiant cards have no etch asset. The CSS fallback repeats trainerbg at 25% width.
    let dims = vec2f(textureDimensions(trainerTexture));
    let tile = vec2f(0.25, 0.25 * 0.718 * dims.y / dims.x);
    let foil = textureSampleLevel(trainerTexture, linearSampler, fract((cardUV-0.5)/tile+0.5), 0.0);
    let rainbow = rainbowGradient(cardUV);
    let artworkLayer = applyFilter(mix(rainbow, abs(rainbow-foil.rgb), foil.a), 0.52, 2.6, 1.8);
    shine = mix(shine, colorDodgeBlend(shine, artworkLayer), isInArtworkArea(cardUV));

    let glitterUv = fract((cardUV-0.5)/0.15+0.5);
    let glitter = textureSampleLevel(glitterTexture, linearSampler, glitterUv, 0.0);
    let f = ellipseFraction((cardUV-0.5)/3.5+0.5);
    let glitterBase = gradientMix(vec4f(0.58,0.58,0.58,0.8), vec4f(0.2,0.2,0.2,0.9),
                                  clamp((f-0.1)/0.1, 0.0, 1.0));
    let glitterLayer = applyFilter(colorDodgeBlend(glitterBase.rgb, glitter.rgb), 0.56, 1.75, 0.45);
    shine = overlayBlend(shine, glitterLayer);
    shine = applyFilter(shine, 0.44, 1.85, 1.5);
    let inset = abs(cardUV-0.5) - vec2f(0.46,0.472);
    let clip = 1.0-step(0.0, max(inset.x,inset.y));
    var cardRgb = mix(textureColor.rgb, colorDodgeBlend(textureColor.rgb, shine), uniforms.opacity*clip*cardMask);

    let glare = gradientMix(vec4f(1,1,1,0.33), vec4f(0.25,0.25,0.25,1),
                            circleRadiusFraction(cardUV, uniforms.pointer)/1.1);
    let filtered = applyFilter(glare.rgb, 0.92, 1.35, 1.0);
    cardRgb = mix(cardRgb, hardLightBlend(cardRgb, filtered), glare.a * uniforms.opacity * cardMask);

    let finalCard = vec4f(cardRgb, textureColor.a * cardMask);
    let finalColor = vec4f(
        mix(shadowColor.rgb, finalCard.rgb, finalCard.a),
        max(shadowColor.a, finalCard.a)
    );

    if (finalColor.a <= 0.0) { discard; }
    return finalColor;
}
