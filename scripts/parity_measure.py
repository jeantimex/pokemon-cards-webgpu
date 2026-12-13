"""Measure card-face pixels only. Requires opencv-python and numpy."""
import csv
import os
import json
from pathlib import Path
import cv2
import numpy as np

out = Path(os.getenv('PARITY_OUT','reports/parity/updated'))
info = json.loads((out/'manifest.json').read_text(encoding='utf8'))
cv2.setNumThreads(1)


def project(xy):
    x,y = xy or (.5,.5)
    yaw,pitch = np.deg2rad([(0.5-x)*100/3.5,(y-0.5)*100/3.5])
    w,h = 180-6,180/.718-6
    corners = [(-w+10,-h),(w-10,-h),(w,-h+10),(w,h-10),
               (w-10,h),(-w+10,h),(-w,h-10),(-w,-h+10)]
    pts = []
    for u,v in corners:
        z = v*np.sin(pitch)
        k = 600/(600+u*np.sin(yaw)-z*np.cos(yaw))
        pts.append([250+k*(u*np.cos(yaw)+z*np.sin(yaw)),300+k*v*np.cos(pitch)])
    return np.rint(pts).astype('int32')


def mask(points):
    m = np.zeros((600,500),np.uint8)
    cv2.fillConvexPoly(m,points,1)
    assert not (m[0].any() or m[-1].any())
    return m.astype(bool)


def measure(i,item):
    rows = []
    for pose,xy in info['poses'].items():
        path = out/'raw'/f'{i:03}-{pose}.png'
        a = cv2.imread(str(path))
        assert a.shape == (600,1000,3)
        m = masks[pose]
        def diff(img):
            return img[:,500:].astype('int16')-img[:,:500]
        d = diff(a)[m]
        if pose=='idle':
            idle = d
        if pose=='center':
            response = np.abs(d-idle).mean()
        err = np.abs(d)
        smooth = np.abs(diff(cv2.GaussianBlur(a,(9,9),2))[m]).mean()
        row = dict(entry=i,category=item['category'],card=item['name'],id=item['id'],
                   pose=pose,pixels=len(d),mae=err.mean(),smooth_mae=smooth,
                   p95_pixel_mae=np.percentile(err.mean(axis=1),95),
                   pct_max_over_20=100*np.mean(err.max(axis=1)>20),
                   center_response_mae=response if pose=='center' else '')
        for j,ch in enumerate('bgr'):
            row['mae_'+ch]=err[:,j].mean()
            row['bias_'+ch]=d[:,j].mean()
        rows.append({k:round(float(v),4) if isinstance(v,np.floating) else v for k,v in row.items()})
    return rows


if __name__=='__main__':
    from concurrent.futures import ThreadPoolExecutor
    masks = {p:mask(project(xy)) for p,xy in info['poses'].items()}
    with ThreadPoolExecutor(4) as pool:
        rows = [r for batch in pool.map(lambda t:measure(*t),enumerate(info['items'])) for r in batch]
    with (out/'measurements.csv').open('w',newline='',encoding='utf8') as f:
        writer = csv.DictWriter(f,fieldnames=rows[0])
        writer.writeheader()
        writer.writerows(rows)
    polygons = {p:project(xy).tolist() for p,xy in info['poses'].items()}
    prefix = {'updated': 'const updatedRows=', 'final': 'const finalRows='}.get(
        out.name, 'const points='+json.dumps(polygons)+';\nconst rows=')
    (out/'data.js').write_text(prefix+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf8')

    # Generate portable tables and a masked example of the largest active error per category.
    from statistics import mean
    def avg(batch, key='mae'):
        return mean(r[key] for r in batch)

    groups = {name:[r for r in rows if r['category']==name]
              for name in dict.fromkeys(r['category'] for r in rows)}
    groups = sorted(groups.items(),key=lambda pair:-avg([r for r in pair[1] if r['pose']!='idle']))
    lines = ['# Results by category','',
             'Active is the mean of the nine pointer positions. Response compares the change from idle to center in each pane. All columns except counts and percentages are in 8-bit channel levels.','',
             '|Category|Cards|Idle|Center|Tilted|Active|Smoothed active|Center response|Active bias R / G / B|Over 20|',
             '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|']
    details = []
    (out/'examples').mkdir(exist_ok=True)
    for j,(cat,g) in enumerate(groups):
        poses = list(info['poses'])
        bypose = [[r for r in g if r['pose']==p] for p in poses]
        idle,center = bypose[:2]
        tilted = sum(bypose[2:],[])
        active = center+tilted
        bias = ' / '.join(f"{avg(active,'bias_'+ch):+.1f}" for ch in 'rgb')
        lines.append(f"|{cat}|{len(idle)}|{avg(idle):.2f}|{avg(center):.2f}|{avg(tilted):.2f}|{avg(active):.2f}|{avg(active,'smooth_mae'):.2f}|{avg(center,'center_response_mae'):.2f}|{bias}|{avg(active,'pct_max_over_20'):.1f}%|")
        peak = max(active,key=lambda r:r['mae'])
        p = peak['pose']
        a = cv2.imread(str(out/'raw'/f"{peak['entry']:03}-{p}.png"))
        css,gpu = a[:,:500].copy(),a[:,500:].copy()
        css[~masks[p]]=0
        gpu[~masks[p]]=0
        diff = cv2.convertScaleAbs(cv2.absdiff(css,gpu),alpha=3)
        img = np.hstack([css,gpu,diff])
        path = f'examples/{j:02}.webp'
        assert cv2.imwrite(str(out/path),img,[cv2.IMWRITE_WEBP_QUALITY,90])
        details.extend(['',f'## {cat}','',
            f"Largest active difference for **{peak['card']}** ({peak['id']}) at **{p}**, MAE **{peak['mae']:.2f}**.",'',
            f'![CSS, WebGPU and absolute RGB difference multiplied by three]({path})','',
            '|Card|ID|'+'|'.join(poses)+'|','|---|---|'+'---:|'*len(poses)])
        for r in idle:
            scores=[x['mae'] for x in g if x['entry']==r['entry']]
            details.append(f"|{r['card']}|{r['id']}|"+'|'.join(f'{v:.2f}' for v in scores)+'|')
    lines+=['','## Results by pose','','|Pose|MAE|Smoothed MAE|Over 20|','|---|---:|---:|---:|']
    for p in poses:
        batch = [r for r in rows if r['pose']==p]
        lines.append(f"|{p}|{avg(batch):.2f}|{avg(batch,'smooth_mae'):.2f}|{avg(batch,'pct_max_over_20'):.1f}%|")
    lines+=['','## Results by card','',
        'Each example shows CSS, WebGPU and absolute RGB difference ×3 from left to right. These compressed previews are for inspection only. Tables use the original lossless pixels. TL, TR, BL and BR indicate the four corners. See the [method and findings](README.md).']
    (out/'results.md').write_text('\n'.join(lines+details)+'\n',encoding='utf8')
