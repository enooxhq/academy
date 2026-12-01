# Baut dist/index.html aus src.html + app.js + Bootcamp-Daten (boxcamp.html)
import os,re
s=open('app.js',encoding='utf-8').read()
old=open('boxcamp.html',encoding='utf-8').read()
i=old.index('const DAYS=')+len('const DAYS=');j=old.index('];\n/* ================= STATE')+1
s=s.replace('/*BOOT*/',old[i:j])
os.makedirs('dist',exist_ok=True)
open('dist/index.html','w',encoding='utf-8').write(open('src.html',encoding='utf-8').read().replace('/*__APP__*/',s))
print('dist/index.html gebaut')

# Service Worker mit vollständiger Offline-Dateiliste
import glob
core=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","favicon-32.png"]+sorted(os.path.relpath(p,'dist').replace(os.sep,'/') for p in glob.glob('dist/assets/*')+glob.glob('dist/assets/coach/*') if os.path.isfile(p) and not p.endswith('og-share.jpg') and '/ref-' not in p.replace(os.sep,'/'))+sorted(os.path.relpath(p,'dist').replace(os.sep,'/') for p in glob.glob('dist/fonts/*'))
sw=open('dist/sw.js',encoding='utf-8').read()
import json
sw=re.sub(r'const C="[^"]*",CORE=\[.*?\];','const C="cfa-v9",CORE='+json.dumps(core)+';',sw,count=1,flags=re.S) if False else sw
open('dist/sw.js','w',encoding='utf-8').write(re.sub(r'const C="[^"]*",CORE=\[.*?\];',lambda m:'const C="cfa-v9",CORE='+json.dumps(core)+';',sw,count=1,flags=re.S))
print('sw.js:',len(core),'Dateien')
