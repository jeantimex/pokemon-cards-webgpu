import shader from './mipmaps.wgsl?raw';

// Downsample once per card upload. Each pass reads only the preceding level.
export function createMipmapGenerator(device: GPUDevice, sampler: GPUSampler) {
  const module = device.createShaderModule({ code: shader });
  const pipeline = device.createRenderPipeline({
    layout: 'auto',
    vertex: { module, entryPoint: 'vertexMain' },
    fragment: { module, entryPoint: 'fragmentMain', targets: [{ format: 'rgba8unorm' }] },
  });
  const layout = pipeline.getBindGroupLayout(0);
  return (texture: GPUTexture) => {
    const encoder = device.createCommandEncoder();
    let source = texture.createView({ mipLevelCount: 1 });
    for (let level = 1; level < texture.mipLevelCount; level++) {
      const view = texture.createView({ baseMipLevel: level, mipLevelCount: 1 });
      const pass = encoder.beginRenderPass({
        colorAttachments: [{ view, loadOp: 'clear', storeOp: 'store' }],
      });
      pass.setPipeline(pipeline);
      pass.setBindGroup(
        0,
        device.createBindGroup({
          layout,
          entries: [
            { binding: 0, resource: sampler },
            { binding: 1, resource: source },
          ],
        }),
      );
      pass.draw(3);
      pass.end();
      source = view;
    }
    device.queue.submit([encoder.finish()]);
  };
}
