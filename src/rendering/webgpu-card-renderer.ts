import cardShadow from './card-shadow.wgsl?raw';
import cardSampling from './card-sampling.wgsl?raw';
import { createMipmapGenerator } from './mipmaps';
import type { CardPointer } from '../ui/css-card-controller';
import { getLocalFoilImageUrl } from '../effects/asset-paths';
import { getCardPatternSeed } from '../effects/card-pattern-seed';
import type { EffectVariant } from '../effects/category-types';
import type { Card } from '../types';
import type { CardEffect } from './card-effect';
import { getEffect } from './effect-registry';
import { appUrl } from '../app/asset-url';

interface WebGpuCardRendererOptions {
  canvas: HTMLCanvasElement;
  webgpuPane: HTMLElement;
}

// CSS "ease" is cubic-bezier(0.25, 0.1, 0.25, 1). Solve x(t) for
// elapsed time, then use y(t) to interpolate the box-shadow layers.
function shadowEase(progress: number) {
  if (progress >= 1) return 1;
  let t = progress;
  for (let i = 0; i < 5; i++) {
    const x = t * (0.75 + t * (t - 0.75));
    t -= (x - progress) / (0.75 + t * (3 * t - 1.5));
  }
  return t * (0.3 + t * (2.4 - 1.7 * t));
}

function getReverseHoloFoilBrightness(card: Card) {
  const types = new Set((card.types ?? []).map((type) => type.toLowerCase()));
  if (types.has('lightning')) return 0.7;
  if (types.has('darkness')) return 0.8;
  if (types.has('metal')) return 0.6;
  return 0.55;
}

function getArtworkClipMode(card: Card) {
  const subtypes = (card.subtypes ?? []).map((subtype) => subtype.toLowerCase());
  if (card.supertype.toLowerCase() === 'trainer') return 2;
  if (subtypes.some((subtype) => subtype.startsWith('stage'))) return 1;
  return 0;
}

function getEffectKind(categoryName: string, card: Card) {
  if (categoryName === 'Secret Rare (Gold)' && card.number.match(/^[tg]g/i)) return 1;
  if (categoryName !== 'Shiny Vault' || !card.number.toLowerCase().startsWith('sv')) return 0;
  const subtypes = new Set((card.subtypes ?? []).map((subtype) => subtype.toLowerCase()));
  if (subtypes.has('vmax')) return 2;
  if (subtypes.has('v')) return 1;
  return 0;
}

export interface WebGpuCardRenderer {
  updateTexture(
    url: string,
    categoryName: string,
    card: Card,
    variant: EffectVariant,
  ): Promise<void>;
  setPointer(pointer: CardPointer): void;
  handlePointerMove(event: PointerEvent): CardPointer;
  handlePointerLeave(): void;
  resetPointer(): void;
  setFocus(focused: boolean, color: string): void;
  render(): void;
}

export async function createWebGpuCardRenderer({
  canvas,
  webgpuPane,
}: WebGpuCardRendererOptions): Promise<WebGpuCardRenderer> {
  if (!navigator.gpu) {
    alert('WebGPU not supported on this browser.');
    throw new Error('WebGPU not supported');
  }

  const adapter = await navigator.gpu.requestAdapter();
  if (!adapter) {
    alert('No appropriate GPUAdapter found.');
    throw new Error('No appropriate GPUAdapter found');
  }

  const device = await adapter.requestDevice();
  const context = canvas.getContext('webgpu');

  if (!context) {
    throw new Error('Unable to acquire WebGPU context');
  }

  let devicePixelRatio = window.devicePixelRatio || 1;
  const presentationFormat = navigator.gpu.getPreferredCanvasFormat();

  const canvasConfiguration: GPUCanvasConfiguration = {
    device,
    format: presentationFormat,
    alphaMode: 'premultiplied',
  };

  context.configure(canvasConfiguration);

  const filtering = {
    magFilter: 'linear',
    minFilter: 'linear',
    mipmapFilter: 'linear',
  } satisfies GPUSamplerDescriptor;
  const sampler = device.createSampler(filtering);
  const repeatSampler = device.createSampler({
    ...filtering,
    addressModeU: 'repeat',
    addressModeV: 'repeat',
  });
  const generateMipmaps = createMipmapGenerator(device, sampler);

  const cardAspect = 0.718;
  const quadScale = 1.2;
  const vertices = new Float32Array([
    -1.0 * quadScale,
    (-1.0 / cardAspect) * quadScale,
    0,
    1,
    1.0 * quadScale,
    (-1.0 / cardAspect) * quadScale,
    1,
    1,
    1.0 * quadScale,
    (1.0 / cardAspect) * quadScale,
    1,
    0,
    -1.0 * quadScale,
    (1.0 / cardAspect) * quadScale,
    0,
    0,
  ]);
  const indices = new Uint16Array([0, 1, 2, 0, 2, 3]);

  const vertexBuffer = device.createBuffer({
    size: vertices.byteLength,
    usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
  });
  device.queue.writeBuffer(vertexBuffer, 0, vertices);

  const indexBuffer = device.createBuffer({
    size: indices.byteLength,
    usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST,
  });
  device.queue.writeBuffer(indexBuffer, 0, indices);

  // Uniform layout (96 bytes / 24 floats):
  // resolution(2) + pointer(2) + rotation(2) + time(1) + dpr(1) + perspective(1) + opacity(1) + foilBrightness(1) + reserved(2) + cosmosOffset(2) + clipMode(1) + shinyKind(1) + hasMask(1) + viewportWidth(1) + padding(1) + focusGlow(4)
  const uniformBuffer = device.createBuffer({
    size: 96,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  });

  const bindGroupLayout = device.createBindGroupLayout({
    entries: [
      { binding: 0, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: {} },
      { binding: 1, visibility: GPUShaderStage.FRAGMENT, sampler: {} },
      { binding: 2, visibility: GPUShaderStage.FRAGMENT, texture: {} },
      { binding: 3, visibility: GPUShaderStage.FRAGMENT, texture: {} },
      { binding: 4, visibility: GPUShaderStage.FRAGMENT, texture: {} },
      { binding: 5, visibility: GPUShaderStage.FRAGMENT, texture: {} },
      { binding: 6, visibility: GPUShaderStage.FRAGMENT, texture: {} },
      { binding: 7, visibility: GPUShaderStage.FRAGMENT, texture: {} },
      { binding: 8, visibility: GPUShaderStage.FRAGMENT, sampler: {} },
    ],
  });

  const pipelineLayout = device.createPipelineLayout({
    bindGroupLayouts: [bindGroupLayout],
  });

  // Pipeline cache — keyed by effect id, built on first use
  const pipelineCache = new Map<string, GPURenderPipeline>();

  function buildPipeline(effect: CardEffect): GPURenderPipeline {
    const shaderModule = device.createShaderModule({
      code: cardShadow + cardSampling + effect.shaderCode,
    });
    return device.createRenderPipeline({
      layout: pipelineLayout,
      vertex: {
        module: shaderModule,
        entryPoint: 'vertexMain',
        buffers: [
          {
            arrayStride: 16,
            attributes: [
              { shaderLocation: 0, offset: 0, format: 'float32x2' },
              { shaderLocation: 1, offset: 8, format: 'float32x2' },
            ],
          },
        ],
      },
      fragment: {
        module: shaderModule,
        entryPoint: 'fragmentMain',
        targets: [
          {
            format: presentationFormat,
            blend: {
              color: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
              alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
            },
          },
        ],
      },
      primitive: { topology: 'triangle-list' },
    });
  }

  function getPipeline(effect: CardEffect): GPURenderPipeline {
    let pipeline = pipelineCache.get(effect.id);
    if (!pipeline) {
      pipeline = buildPipeline(effect);
      pipelineCache.set(effect.id, pipeline);
    }
    return pipeline;
  }

  const auxiliaryTextureCache = new Map<string, Promise<GPUTexture>>();

  function getCachedTexture(textureUrl: string) {
    let texture = auxiliaryTextureCache.get(textureUrl);
    if (!texture) {
      // Several slots can request the same tile during a single card change.
      texture = createTextureFromUrl(appUrl(textureUrl)).catch((error) => {
        auxiliaryTextureCache.delete(textureUrl);
        throw error;
      });
      auxiliaryTextureCache.set(textureUrl, texture);
    }
    return texture;
  }

  async function getAuxiliaryTextures(effect: CardEffect) {
    const textureUrls = effect.auxiliaryTextureUrls ?? [
      effect.auxiliaryTextureUrl ?? 'img/glitter.png',
    ];
    const paddedTextureUrls = [
      textureUrls[0] ?? 'img/glitter.png',
      textureUrls[1] ?? 'img/glitter.png',
      textureUrls[2] ?? 'img/glitter.png',
    ];
    return Promise.all(paddedTextureUrls.map(getCachedTexture));
  }

  function createBindGroup(
    cardTex: GPUTexture,
    foilTex: GPUTexture,
    maskTex: GPUTexture,
    auxiliaryTextures: readonly GPUTexture[],
  ): GPUBindGroup {
    return device.createBindGroup({
      layout: bindGroupLayout,
      entries: [
        { binding: 0, resource: { buffer: uniformBuffer } },
        { binding: 1, resource: sampler },
        { binding: 2, resource: cardTex.createView() },
        { binding: 3, resource: foilTex.createView() },
        { binding: 4, resource: maskTex.createView() },
        { binding: 5, resource: auxiliaryTextures[0].createView() },
        { binding: 6, resource: auxiliaryTextures[1].createView() },
        { binding: 7, resource: auxiliaryTextures[2].createView() },
        { binding: 8, resource: repeatSampler },
      ],
    });
  }

  let cardTexture = createSolidTexture([255, 255, 255, 255]);
  let foilTexture = createSolidTexture([0, 0, 0, 255]);
  let maskTexture = createSolidTexture([0, 0, 0, 0]);
  const initialEffect = getEffect('');
  let activePipeline = getPipeline(initialEffect);
  let activeAuxiliaryTextures = await getAuxiliaryTextures(initialEffect);
  let bindGroup = createBindGroup(cardTexture, foilTexture, maskTexture, activeAuxiliaryTextures);

  let targetMouseX = 0.5;
  let targetMouseY = 0.5;
  let currentMouseX = 0.5;
  let currentMouseY = 0.5;
  let targetRotationX = 0;
  let targetRotationY = 0;
  let currentRotationX = 0;
  let currentRotationY = 0;
  let targetOpacity = 0;
  let currentOpacity = 0;
  let foilBrightness = 0.55;

  let cosmosOffsetX = 0;
  let cosmosOffsetY = 0;
  let artworkClipMode = 0;
  let shinyKind = 0;
  let activeHasMask = 0;
  const startTime = performance.now();
  let renderWidth = 1;
  let renderHeight = 1;
  let resetTimer: number | undefined;

  function resetPointer() {
    window.clearTimeout(resetTimer);
    targetMouseX = 0.5;
    targetMouseY = 0.5;
    targetRotationX = 0;
    targetRotationY = 0;
    targetOpacity = 0;
  }

  function scheduleReset(delay = 500) {
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(resetPointer, delay);
  }

  function getCardBounds() {
    const rect = canvas.getBoundingClientRect();
    const cardWidth = Math.min(rect.height * 0.6, rect.width - 48);
    const cardHeight = cardWidth / cardAspect;
    const left = rect.left + (rect.width - cardWidth) / 2;
    const top = rect.top + (rect.height - cardHeight) / 2;
    return { width: cardWidth, height: cardHeight, cardLeft: left, cardTop: top };
  }

  function setPointer(pointer: CardPointer) {
    window.clearTimeout(resetTimer);
    targetMouseX = Math.min(Math.max(pointer.x, 0), 1);
    targetMouseY = Math.min(Math.max(pointer.y, 0), 1);
    const centerX = targetMouseX - 0.5;
    const centerY = targetMouseY - 0.5;
    targetRotationX = (-(centerX * 100) / 3.5) * (Math.PI / 180);
    targetRotationY = (-(centerY * 100) / 3.5) * (Math.PI / 180);
    targetOpacity = 1;
  }

  canvas.addEventListener('pointerdown', (event) => {
    const bounds = getCardBounds();
    if (
      Math.abs(event.clientX - bounds.cardLeft - bounds.width / 2) > bounds.width / 2 ||
      Math.abs(event.clientY - bounds.cardTop - bounds.height / 2) > bounds.height / 2
    ) {
      event.preventDefault();
      canvas.blur();
    }
  });

  function handlePointerMove(event: PointerEvent) {
    const bounds = getCardBounds();
    const pointer = {
      x: (event.clientX - bounds.cardLeft) / bounds.width,
      y: (event.clientY - bounds.cardTop) / bounds.height,
    };
    setPointer(pointer);
    return pointer;
  }

  function handlePointerLeave() {
    scheduleReset();
  }

  function resizeCanvas() {
    devicePixelRatio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    renderWidth = Math.max(1, Math.round(rect.width * devicePixelRatio));
    renderHeight = Math.max(1, Math.round(rect.height * devicePixelRatio));
    if (canvas.width !== renderWidth || canvas.height !== renderHeight) {
      canvas.width = renderWidth;
      canvas.height = renderHeight;
      context.configure(canvasConfiguration);
    }
  }

  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(webgpuPane);
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function createSolidTexture(rgba: [number, number, number, number]) {
    const tex = device.createTexture({
      size: [1, 1, 1],
      format: 'rgba8unorm',
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
    });
    device.queue.writeTexture({ texture: tex }, new Uint8Array(rgba), { bytesPerRow: 4 }, [1, 1]);
    return tex;
  }

  async function createTextureFromUrl(url: string, gallery = false) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Unable to load texture: ${url}`);
    const blob = await response.blob();
    const source = await createImageBitmap(blob);
    const tex = device.createTexture({
      size: [source.width, source.height, 1],
      mipLevelCount: 1 + Math.floor(Math.log2(Math.max(source.width, source.height))),
      format: 'rgba8unorm',
      usage:
        GPUTextureUsage.TEXTURE_BINDING |
        GPUTextureUsage.COPY_DST |
        GPUTextureUsage.RENDER_ATTACHMENT,
    });
    device.queue.copyExternalImageToTexture({ source }, { texture: tex }, [
      source.width,
      source.height,
    ]);
    source.close();
    generateMipmaps(tex, gallery);
    return tex;
  }

  let textureRequest = 0;

  async function updateTexture(
    url: string,
    categoryName: string,
    card: Card,
    variant: EffectVariant,
  ) {
    const request = ++textureRequest;
    const effect = getEffect(categoryName);
    const nextPipeline = getPipeline(effect);
    const foilUrl = getLocalFoilImageUrl(card, 'foils', categoryName, variant);
    const maskUrl = getLocalFoilImageUrl(card, 'masks', categoryName, variant);
    const [nextCardTexture, nextFoilTexture, nextMaskTexture, nextAuxiliary] = await Promise.all([
      createTextureFromUrl(url, categoryName === 'Trainer Gallery Holofoil' && !maskUrl),
      foilUrl ? createTextureFromUrl(foilUrl) : Promise.resolve(createSolidTexture([0, 0, 0, 255])),
      maskUrl ? createTextureFromUrl(maskUrl) : Promise.resolve(createSolidTexture([0, 0, 0, 0])),
      getAuxiliaryTextures(effect),
    ]);

    // Decoding a 4x card can finish after a later selection.
    if (request !== textureRequest) {
      nextCardTexture.destroy();
      nextFoilTexture.destroy();
      nextMaskTexture.destroy();
      return;
    }
    const previousCardTexture = cardTexture;
    const previousFoilTexture = foilTexture;
    const previousMaskTexture = maskTexture;
    cardTexture = nextCardTexture;
    foilTexture = nextFoilTexture;
    maskTexture = nextMaskTexture;
    activePipeline = nextPipeline;
    activeAuxiliaryTextures = nextAuxiliary;
    foilBrightness = getReverseHoloFoilBrightness(card);
    const patternSeed = getCardPatternSeed(card);
    cosmosOffsetX = patternSeed.cosmosPixels.x;
    cosmosOffsetY = patternSeed.cosmosPixels.y;
    artworkClipMode = getArtworkClipMode(card);
    shinyKind = getEffectKind(categoryName, card);
    activeHasMask = maskUrl ? 1 : 0;
    bindGroup = createBindGroup(cardTexture, foilTexture, maskTexture, activeAuxiliaryTextures);
    previousCardTexture.destroy();
    previousFoilTexture.destroy();
    previousMaskTexture.destroy();
  }

  let glow = [0, 0, 0];
  let focus = 0;
  let focusStart = 0;
  let focusTarget = 0;
  let focusTime = 0;

  function setFocus(focused: boolean, color: string) {
    // The reference card resolves the type-specific --card-glow to sRGB.
    const channels = color.match(/[\d.]+/g);
    if (channels && channels.length >= 3) {
      glow = channels.slice(0, 3).map((v) => Number(v) / 255);
    }
    if (focusTarget === Number(focused)) return;
    focusStart = focus;
    focusTarget = focused ? 1 : 0;
    focusTime = performance.now();
  }

  function render() {
    const progress = Math.min(1, (performance.now() - focusTime) / 400);
    focus = focusStart + (focusTarget - focusStart) * shadowEase(progress);
    currentMouseX += (targetMouseX - currentMouseX) * 0.15;
    currentMouseY += (targetMouseY - currentMouseY) * 0.15;
    currentRotationX += (targetRotationX - currentRotationX) * 0.15;
    currentRotationY += (targetRotationY - currentRotationY) * 0.15;
    currentOpacity += (targetOpacity - currentOpacity) * 0.15;

    const time = (performance.now() - startTime) / 1000;
    const cssPerspective = 600 * ((2 * devicePixelRatio) / renderHeight);
    const uniformData = new Float32Array([
      renderWidth,
      renderHeight,
      currentMouseX,
      currentMouseY,
      currentRotationX,
      currentRotationY,
      time,
      devicePixelRatio,
      cssPerspective,
      currentOpacity,
      foilBrightness,
      0,
      0,
      cosmosOffsetX,
      cosmosOffsetY,
      artworkClipMode,
      shinyKind,
      activeHasMask,
      window.innerWidth,
      0,
      ...glow,
      focus,
    ]);
    device.queue.writeBuffer(uniformBuffer, 0, uniformData);

    const commandEncoder = device.createCommandEncoder();
    const textureView = context.getCurrentTexture().createView();
    const renderPass = commandEncoder.beginRenderPass({
      colorAttachments: [
        {
          view: textureView,
          clearValue: { r: 0, g: 0, b: 0, a: 0 },
          loadOp: 'clear',
          storeOp: 'store',
        },
      ],
    });
    renderPass.setPipeline(activePipeline);
    renderPass.setBindGroup(0, bindGroup);
    renderPass.setVertexBuffer(0, vertexBuffer);
    renderPass.setIndexBuffer(indexBuffer, 'uint16');
    renderPass.drawIndexed(indices.length);
    renderPass.end();

    device.queue.submit([commandEncoder.finish()]);
  }

  return {
    updateTexture,
    setPointer,
    handlePointerMove,
    handlePointerLeave,
    resetPointer,
    setFocus,
    render,
  };
}
