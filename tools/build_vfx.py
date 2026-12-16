#!/usr/bin/env python3
"""Builds assets/vfx from the extracted PVFX Foundry pack (CC0, see PVFX-LICENSE.txt).
Usage: python3 tools/build_vfx.py <extracted-dir> [<extracted-dir> ...]
Only the 'lit' tier packed sheet of each effect is kept; colours are applied at runtime. Writes assets/vfx/<category>/<effect>.png and assets/vfx/index.json."""
import json,os,shutil,sys
out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','vfx')
idx={}
for root in sys.argv[1:]:
    for cat in sorted(os.listdir(root)):
        cd=os.path.join(root,cat)
        if cat.startswith('__') or not os.path.isdir(cd):continue
        for eff in sorted(os.listdir(cd)):
            d=os.path.join(cd,eff,'lit','packed')
            mp=os.path.join(d,'manifest.json')
            if not os.path.exists(mp):continue
            m=json.load(open(mp))
            os.makedirs(os.path.join(out,cat),exist_ok=True)
            shutil.copyfile(os.path.join(d,'sprite-sheet.png'),os.path.join(out,cat,eff+'.png'))
            fr=[]
            for f in m['frames']:
                s=f['sheet'];tb=f['trim_bounds'];du=f['duration']
                fr.append([s['x'],s['y'],s['width'],s['height'],tb[0],tb[1],round(du['numerator_ms']/du['denominator'],2)])
            idx[cat+'/'+eff]={'s':m['source_size'],'p':m['pivot'],'l':1 if m.get('loop_mode')=='loop' else 0,'f':fr}
json.dump(idx,open(os.path.join(out,'index.json'),'w'),separators=(',',':'))
print(len(idx),'effects')
