"""Compare the baseline and updated runs using identical card and pose keys."""
import csv
from pathlib import Path
from statistics import mean

root = Path('reports/parity')
out = root / 'updated'

def read(folder):
    with (folder/'measurements.csv').open(encoding='utf8') as f:
        return list(csv.DictReader(f))

old, new = read(root), read(out)
assert len(old)==len(new)>0
fields = ('entry','category','id','pose','pixels')
assert all(a[k]==b[k] for a,b in zip(old,new) for k in fields)

def average(group, key='mae'):
    return mean(float(r[key]) for r in group)

def active(group):
    return [r for r in group if r['pose']!='idle']

def summary(name, a, b):
    x,y = average(a),average(b)
    return f'|{name}|{x:.2f}|{y:.2f}|{100*(x-y)/x:.1f}%|{average(a,"pct_max_over_20"):.1f}%|{average(b,"pct_max_over_20"):.1f}%|'

lines = ['# WebGPU changes compared with the CSS reference','',
    '[Original run](../README.md) · [Updated card and pose tables](results.md) · [Updated measurements](measurements.csv) · [Viewer](../index.html)','',
    'Lower mean absolute error (MAE) indicates closer agreement. Each pose and card has equal weight. Over 20 is the percentage of face pixels with at least one channel differing by more than 20 out of 255. The same mask excludes the outer edges, shadows and background in both runs.','',
    '|Group|Original MAE|Updated MAE|Reduction|Original over 20|Updated over 20|',
    '|---|---:|---:|---:|---:|---:|',
    summary('All active',active(old),active(new))]
for p in dict.fromkeys(r['pose'] for r in new):
    lines.append(summary(p,*[[r for r in run if r['pose']==p] for run in (old,new)]))
lines+=['', '## Active poses by category','',lines[6],lines[7]]
for cat in sorted(set(r['category'] for r in new),key=lambda cat:-average([r for r in active(new) if r['category']==cat])):
    lines.append(summary(cat,*[[r for r in active(run) if r['category']==cat] for run in (old,new)]))
diffs=[]
for a,b in zip(old,new):
    diffs.append(dict(category=a['category'],card=a['card'],id=a['id'],pose=a['pose'],
                      original=a['mae'],updated=b['mae'],change=round(float(b['mae'])-float(a['mae']),4)))
with (out/'changes.csv').open('w',newline='',encoding='utf8') as f:
    writer=csv.DictWriter(f,fieldnames=diffs[0])
    writer.writeheader()
    writer.writerows(diffs)
cards={r['id'] for r in new}
better=sum(mean(d['change'] for d in diffs if d['id']==card and d['pose']!='idle')<0 for card in cards)
lines+=['','## Renderer changes','','The CSS reference is unchanged. WebGPU now samples mipmapped card, foil and mask textures, aligns image bounds in CSS pixels and computes circular gradients in card space. Several effects now composite their child layers before applying the parent filter and mask. The full grid was captured in Chrome at 1000 x 600 and device scale 1. The comparison covers settled poses only. It does not measure frame rate, upload cost or other browsers.', '', '## Individual comparisons','',
        f"{better} of {len(cards)} cards improved on average across active poses. Across all {len(diffs)} comparisons including idle, {sum(d['change']<0 for d in diffs)} improved and {sum(d['change']>0 for d in diffs)} worsened. [All changes](changes.csv) lists every pair. Negative changes indicate lower error.",'',
        '## Highest remaining errors','','|Card|Category|Pose|MAE|','|---|---|---|---:|']
for r in sorted(new,key=lambda r:-float(r['mae']))[:10]:
    lines.append(f"|{r['card']} ({r['id']})|{r['category']}|{r['pose']}|{float(r['mae']):.2f}|")
(out/'README.md').write_text('\n'.join(lines)+'\n',encoding='utf8')
