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
    _pad0: f32,
    _pad1: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;
@group(0) @binding(3) var foilTexture: texture_2d<f32>;
@group(0) @binding(4) var maskTexture: texture_2d<f32>;
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;
@group(0) @binding(6) var illusionTexture: texture_2d<f32>;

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

fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), base)
    );
}

fn colorBurnBlend(base: vec3f, blend: vec3f) -> vec3f {
    return 1.0 - min((1.0 - base) / max(blend, vec3f(0.0001)), vec3f(1.0));
}

fn rainbowVmaxColor(index: i32) -> vec3f {
    switch (((index % 7) + 7) % 7) {
        case 0: { return vec3f(0.581, 0.159, 0.159); }
        case 1: { return vec3f(0.597, 0.459, 0.183); }
        case 2: { return vec3f(0.35, 0.56, 0.14); }
        case 3: { return vec3f(0.14, 0.56, 0.56); }
        case 4: { return vec3f(0.14, 0.56, 0.56); }
        case 5: { return vec3f(0.168, 0.39, 0.612); }
        default: { return vec3f(0.367, 0.14, 0.48); }
    }
}

fn vmaxRainbowGradient(layerUv: vec2f) -> vec3f {
    let t = cssLinearGradientT(fract(layerUv), -30.0, getCardSize()) * 21.0;
    let idx = i32(floor(t));
    return mix(rainbowVmaxColor(idx), rainbowVmaxColor(idx + 1), fract(t));
}

fn vmaxMainRadial(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let dark = vec4f(0.098, 0.096, 0.105, 1.0);
    let pale = vec4f(0.795, 0.8, 0.805, 0.1);
    let white = vec4f(0.95, 0.95, 0.95, 0.98);
    if (t < 0.10) { return dark; }
    if (t < 0.50) { return gradientMix(dark, pale, linearStep(0.10, 0.50, t)); }
    return gradientMix(pale, white, linearStep(0.50, 0.90, t));
}

fn vmaxBeforeRadial(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let light = vec4f(0.91, 0.909, 0.915, 0.95);
    let gray = vec4f(0.676, 0.681, 0.684, 0.5);
    let black = vec4f(0.0, 0.0, 0.0, 1.0);
    if (t < 0.10) { return light; }
    if (t < 0.50) { return gradientMix(light, gray, linearStep(0.10, 0.50, t)); }
    return gradientMix(gray, black, linearStep(0.50, 1.20, t));
}

// Artwork clip: 0 = basic (--clip), 1 = stage, 2 = trainer/item/supporter.
fn artworkClip(uv: vec2f) -> f32 {
    if (uniforms.clipMode < 0.5) {
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= 0.92 && uv.y >= 0.0985 && uv.y <= 0.4715);
    }
    if (uniforms.clipMode < 1.5) {
        // --clip-stage leaves space for the evolution badge at top left.
        let top = 0.16 - 0.02 * linearStep(0.12, 0.16, uv.x)
                       - 0.02 * linearStep(0.16, 0.17, uv.x)
                       - 0.0215 * linearStep(0.54, 0.57, uv.x);
        let right = mix(0.915, 0.92, linearStep(0.0985, 0.4715, uv.y));
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= right && uv.y >= top && uv.y <= 0.4715);
    }
    return select(0.0, 1.0, uv.x >= 0.085 && uv.x <= 0.915 && uv.y >= 0.145 && uv.y <= 0.518);
}

fn shinyRareGlare(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let white = vec4f(1.0, 1.0, 1.0, 1.0);
    let dark = vec4f(0.157, 0.143, 0.153, 1.0);
    return mix(white, dark, linearStep(0.0, 1.50, t));
}

fn shinyVGlare(uv: vec2f) -> vec4f {
    let size = vec2f(1.2, 1.4);
    let pos = (uv - 0.5) / size + 0.5;
    let pixels = size * getCardSize();
    let t = length((pos - uniforms.pointer)*pixels) / length(max(uniforms.pointer, 1.0-uniforms.pointer)*pixels);
    let light = vec4f(0.9, 0.9, 0.9, 1.0);
    let mid = vec4f(0.4275, 0.4575, 0.4725, 1.0);
    let dark = vec4f(0.14, 0.06, 0.113, 1.0);
    if (t < 0.05) { return light; }
    if (t < 0.80) { return mix(light, mid, linearStep(0.05, 0.80, t)); }
    return mix(mid, dark, linearStep(0.80, 1.50, t));
}

fn vmaxGlare(uv: vec2f, strong: bool) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let light = select(vec4f(0.898, 0.897, 0.903, 0.45), vec4f(0.898, 0.897, 0.903, 0.75), strong);
    let mid = select(vec4f(0.285, 0.302, 0.315, 0.45), vec4f(0.285, 0.302, 0.315, 0.65), strong);
    let dark = select(vec4f(0.0, 0.0, 0.0, 0.33), vec4f(0.0, 0.0, 0.0, 0.75), strong);
    if (t < 0.45) { return gradientMix(light, mid, linearStep(0.0, 0.45, t)); }
    return gradientMix(mid, dark, linearStep(0.45, select(1.20, 1.00, strong), t));
}

// The masked glare overlays the translucent parent before its contrast filter.
fn vmaxGlareGroup(uv: vec2f, mask: f32) -> vec4f {
    let bg = vmaxGlare(uv, false);
    let upper = vmaxGlare(uv, true);
    let color = applyFilter(upper.rgb, 1.0, 1.25, 1.0);
    let blended = mix(color, overlayBlend(bg.rgb, color), bg.a);
    let group = alphaOver(bg, vec4f(blended, upper.a * mask));
    return vec4f(applyFilter(group.rgb, 1.0, 1.25, 1.0), group.a);
}

fn vmaxShine(pos: vec2f, lod: f32, base: vec3f, radial: vec4f, foil: vec4f, hue: vec3f) -> vec3f {
    // CSS percentage positions refer to the free space around the 25% tile.
    let a = (pos - vec2f(0.40, 0.45) * 0.75) / 0.25;
    let b = (pos - vec2f(0.55) * 0.75) / 0.25;
    let glitterA = textureSampleLevel(glitterTexture, repeatSampler, a, lod).rgb;
    let glitterB = textureSampleLevel(glitterTexture, repeatSampler, b, lod).rgb;
    let shine = softLightBlend(overlayBlend(base, glitterB), glitterA);
    let burn = mix(foil.rgb, colorBurnBlend(radial.rgb, foil.rgb), radial.a);
    let etched = alphaOver(radial, vec4f(burn, foil.a));
    let before = applyFilter(etched.rgb, 1.0, 1.0, 0.4);
    let combined = mix(shine, max(shine, before), etched.a * 0.35);
    return applyFilter(hueBlend(combined, hue), 1.0, 1.0, 0.85);
}

@fragment
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {
    let cardSize = getCardSize();
    let cornerRadius = 0.04;
    let pxToLocal = 2.0 * uniforms.dpr / uniforms.resolution.y;
    let dist = sdRoundedRect(localPos, cardSize, cornerRadius);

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
        let mask = select(1.0, sampleCover(maskTexture, cardUV).a, uniforms.hasMask > 0.5);
        let pfc = pointerFromCenter();
        let bg = cssBackgroundPosition();
        let isVmax = uniforms.shinyKind > 1.5;
        let isV = uniforms.shinyKind == 1.0;
        var front: vec3f;
        var after: vec3f;
        var glare: vec4f;
        var radial: vec4f;
        let glow = (1.0 - linearStep(0.0, 0.4, circleRadiusFraction(cardUV, uniforms.pointer))) * 0.75;
        if (isVmax) {
            let rainbow = vmaxRainbowGradient(backgroundSampleUv(cardUV, vec2f(4), bg * 1.5));
            let main = vmaxMainRadial(cardUV);
            front = mix(rainbow, colorBurnBlend(main.rgb, rainbow), main.a);
            radial = vmaxBeforeRadial(cardUV);
            let layerSize = vec2f(4, 8);
            let tile = fract(backgroundSampleUv(cardUV, layerSize, 0.5 + (0.5 - bg) * 3.0));
            let t = cssLinearGradientT(tile, -30.0, cardSize * layerSize);
            after = sunpillar(t, true) * (0.75 - pfc * 0.5);
            glare = vmaxGlareGroup(cardUV, mask);
        } else {
            let alpha = radialAlpha(cardUV, bg);
            front = shineLayer(cardUV, bg, alpha, false);
            after = shineLayer(cardUV, bg, alpha, true);
            if (isV) {
                glare = vec4f(applyFilter(shinyVGlare(cardUV).rgb, 0.88, 2.25, 0.7), pfc * 0.75);
            } else {
                glare = vec4f(applyFilter(shinyRareGlare(cardUV).rgb, 1.2, 1.0, 0.7), pfc);
            }
        }
        let opacity = uniforms.opacity * cardMask;

        // Reconstruct the browser's flat artwork grid before projecting it.
        let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;
        let pixel = paintedUv(cardUV) * size - 0.5;
        let origin = floor(pixel) + 0.5;
        let f = fract(pixel);
        let footprint = vec2f(textureDimensions(cardTexture)) / size;
        let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);
        let ratio = size / vec2f(textureDimensions(foilTexture));
        let scale = max(ratio.x, ratio.y);
        // Snap the cover image to the same pixel grid as the card.
        let foilSize = max(size, floor(vec2f(textureDimensions(foilTexture)) * scale));
        let foilOrigin = floor((size - foilSize) * 0.5 + 0.5);
        // Compensate for the second bilinear filter during projection.
        let foilLod = max(0.0, -log2(scale) - 0.8);
        // background-size: 33% auto, centered.
        let illusion = vec2f(textureDimensions(illusionTexture));
        let fallbackSize = 0.33 * size.x * illusion / (illusion.x * size);
        let fallbackRatio = illusion / (size * fallbackSize);
        let fallbackLod = max(0.0, log2(max(fallbackRatio.x, fallbackRatio.y)));
        // The repeating glitter uses fractional CSS dimensions, while
        // the cover image above snaps to the rasterized artwork.
        let layoutSize = cardSize * uniforms.resolution.y;
        let glitterRatio = vec2f(textureDimensions(glitterTexture)) / (layoutSize * 0.25);
        let glitterLod = max(0.0, log2(min(glitterRatio.x, glitterRatio.y)) - 1.0);
        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));
            let weight = mix(1.0 - f, f, corner);
            let pos = (origin + corner) / size;
            var foil: vec4f;
            if (uniforms.hasMask > 0.5) {
                let foilUv = (pos * size - foilOrigin) / foilSize;
                foil = textureSampleLevel(foilTexture, linearSampler, foilUv, foilLod);
            } else {
                let tile = (pos - 0.5) / fallbackSize + 0.5;
                foil = textureSampleLevel(illusionTexture, repeatSampler, tile, fallbackLod);
            }
            let art = textureSampleLevel(cardTexture, linearSampler, pos, lod);
            var reflected: vec3f;
            var shine: vec3f;
            var coverage = mask;
            if (isVmax) {
                reflected = overlayBlend(art.rgb, glare.rgb);
                shine = vmaxShine((origin + corner) / layoutSize, glitterLod, front, radial, foil, after);
            } else {
                reflected = select(art.rgb * glare.rgb, min(art.rgb, glare.rgb), isV);
                coverage *= select(artworkClip(pos), 1.0, isV);
                if (uniforms.hasMask < 0.5 && !isV) {
                    // Unmasked Shiny Rare uses difference for ::after.
                    let base = exclusionBlend(front, foil.rgb);
                    let upper = applyFilter(exclusionBlend(after, foil.rgb), pfc * 0.4 + 0.5, 1.4, 1.2);
                    let group = abs(base - upper);
                    let highlighted = mix(group, min(2.0 * group, vec3f(1)), glow);
                    shine = applyFilter(highlighted, pfc * 0.3 + 0.35, 2.0, 1.5);
                } else {
                    shine = combinedShine(front, after, foil, pfc, mask, glow);
                }
            }
            let lit = mix(art.rgb, reflected, glare.a * opacity);
            let rgb = mix(lit, colorDodgeBlend(lit, shine), coverage * opacity);
            card += weight.x * weight.y * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    let finalColor = alphaOver(shadowColor, finalCard);
    if (finalColor.a <= 0.0) { discard; }
    return finalColor;
}
