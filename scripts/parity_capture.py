"""Run from repo root with Vite on 127.0.0.1:5187 and Python Playwright installed."""
import os
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path(os.getenv('PARITY_OUT','reports/parity/updated'))
raw = out / 'raw'
raw.mkdir(parents=True, exist_ok=True)
poses = dict(idle=None, center=[.5,.5], left=[.22,.5], right=[.78,.5],
             top=[.5,.22], bottom=[.5,.78], TL=[.22,.22], TR=[.78,.22],
             BL=[.22,.78], BR=[.78,.78])

# In-memory hooks only. Keep the application's CSS, uniforms and shaders intact.
def instrument(route):
    res = route.fetch()
    source = res.text()
    if '/main.ts' in route.request.url:
        source = source.split('  setupCardLibraryGui({')[0] + """
        cssPane.hidden = false;
        window.audit = {cardLibrary, cards, updateCard, cssCardController, webgpuRenderer};
        }
        void init();
        """
    else:
        source = source.replace('const time =', 'if(window.settling) return; const time =')
        source = source.replace('await adapter.requestDevice();', """await adapter.requestDevice();
          window.gpuDevice=device;
          window.hardware=[adapter.info.vendor,adapter.info.architecture,adapter.info.description];
          device.onuncapturederror=e=>console.error(e.error.message);
        """)
        assert 'window.settling' in source
    route.fulfill(response=res, body=source)

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome', args=['--enable-unsafe-webgpu',
        '--force-color-profile=srgb','--enable-gpu'])
    page = browser.new_page(viewport=dict(width=1000,height=600),device_scale_factor=1)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
    page.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
    page.route('**/src/main.ts*',instrument)
    page.route('**/rendering/webgpu-card-renderer.ts*',instrument)
    page.route('https://tcg.pokemon.com/**',lambda r:r.fulfill(status=204))
    page.goto('http://127.0.0.1:5187/',wait_until='networkidle')
    print(browser.version, page.evaluate('window.hardware'),errors,flush=True)
    page.wait_for_function('!!window.audit && !!window.gpuDevice',timeout=10000)
    page.add_style_tag(content=""".pane-label,.github-link{display:none}
        *,*::before,*::after{transition:none!important}""")
    page.wait_for_function("""() => {
        const canvas = document.querySelector('#webgpu-canvas');
        const rect = canvas.getBoundingClientRect();
        return rect.x === 500 && rect.width === 500 && rect.height === 600 &&
            canvas.width === 500 && canvas.height === 600;
    }""")
    items = page.evaluate("""()=>Object.entries(audit.cardLibrary.categories).flatMap(
        ([category,cards])=>cards.map(({name,id},index)=>({category,name,id,index})))""")
    if category := os.getenv('PARITY_CATEGORY'):
        if not os.getenv('PARITY_OUT'):
            raise ValueError('Set PARITY_OUT for a single category run')
        items = [item for item in items if item['category']==category]
        if not items:
            raise ValueError(f'Unknown category {category}')
    if os.getenv('PARITY_4X')=='1' and not os.getenv('PARITY_OUT'):
        raise ValueError('Set PARITY_OUT for an upscaled run')
    meta = dict(browser=browser.version, hardware=page.evaluate('hardware'),items=items,poses=poses,
                unused=page.evaluate('audit.cards.map(c=>c.id)').copy())
    meta['unused']=[x for x in meta['unused'] if x not in {i['id'] for i in items}]
    print(len(items),meta['unused'],flush=True)
    if os.getenv('PARITY_IDS') and not os.getenv('PARITY_OUT'):
        raise ValueError('Set PARITY_OUT to a scratch directory for a partial run')
    (out/'manifest.json').write_text(json.dumps(meta,indent=2),encoding='utf8')
    for i,item in enumerate(items):
        if os.getenv('PARITY_IDS') and str(i) not in os.environ['PARITY_IDS'].split(','):
            continue
        print(i,item['category'],item['id'],flush=True)
        page.evaluate("""async ({category,index,upscaled})=>{
          const card=audit.cardLibrary.categories[category][index];
          if(category==='Radiant Holofoil') audit.webgpuRenderer.setPatternParams?.(.2,.4);
          if(upscaled && !card.images.upscaled) throw Error('No 4x image for '+card.id);
          await audit.updateCard(card,category,upscaled);
          await document.querySelector('#css-card-image').decode();
          audit.cssCardController.handleBlur();
          audit.webgpuRenderer.resetPointer();
          await new Promise(r=>setTimeout(r,10));
        }""",dict(item,upscaled=os.getenv("PARITY_4X")=="1"))
        drag = {}
        if os.getenv('PARITY_DRAG') == '1':
            drag = {f'drag{j}': [.645 + j * .0025, .32] for j in range(11)}
        focus = {}
        if os.getenv('PARITY_FOCUS') == '1':
            focus = {'focus': poses['center'], 'focusBR': poses['BR']}
        for pose,xy in {**poses, **drag, **focus}.items():
            if pose == 'focus':
                page.locator('.card__rotator').focus()
                page.wait_for_timeout(450)
            page.evaluate("""async xy=>{
              const {cssCardController:c,webgpuRenderer:g}=audit;
              if(xy){const p={x:xy[0],y:xy[1]};c.setPointer(p);g.setPointer(p)}
              window.settling=true;
              for(let j=0;j<120;j++){c.tick();g.render()}
              window.settling=false;
              g.render();
              await gpuDevice.queue.onSubmittedWorkDone();
              const frame=()=>new Promise(requestAnimationFrame);
              await frame();await frame();
              if(document.querySelector('#css-card').classList.contains('loading'))throw Error('loading')
            }""",xy)
            page.screenshot(path=raw/f'{i:03}-{pose}.png')
            if errors:
                raise RuntimeError(errors)
        if focus:
            page.locator('.card__rotator').blur()
            page.wait_for_timeout(450)
    browser.close()
