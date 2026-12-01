from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import subprocess,os
FD="/usr/share/fonts/opentype/inter/"
A="dist/assets/"
_f={}
def F(n):
    if n not in _f:
        t=TTFont(FD+n);_f[n]=(t,t.getGlyphSet(),t.getBestCmap(),t['head'].unitsPerEm,t['hmtx'])
    return _f[n]
def text(n,s,size,x,y,track=0):
    t,gs,cm,upm,hm=F(n);k=size/upm;d=[];cx=x
    for ch in s:
        g=cm[ord(ch)];p=SVGPathPen(gs);gs[g].draw(TransformPen(p,(k,0,0,-k,cx,y)));d.append(p.getCommands())
        cx+=hm[g][0]*k+track
    return " ".join(d),cx-track-x
R="#E10B2D";RT="#FF2D4A";W="#F4F4F5";K="#0A0A0A"
def lockup(dark,sub):
    ink=W if dark else K; by=RT if dark else R; ash="#9A9AA3" if dark else "#55555C"
    ss=170;sz=70
    tb,wb=text("Inter-SemiBoldItalic.otf","by",sz,0,0,0)
    ts,ws=text("Inter-ExtraBoldItalic.otf","STANIS",ss,0,0,12)
    gap=22;tot=wb+gap+ws
    H=400 if sub else 300;Wd=H*(3 if sub else 4)
    x0=(Wd-tot)/2;base=(H-(0 if not sub else 70))/2+ss*0.36 if not sub else 215
    if not sub: base=185
    tb,_=text("Inter-SemiBoldItalic.otf","by",sz,x0,base,0)
    ts,_=text("Inter-ExtraBoldItalic.otf","STANIS",ss,x0+wb+gap,base,12)
    bx=x0+wb+gap;by_=base+30
    bar=f'<polygon points="{bx+14},{by_} {bx+214},{by_} {bx+200},{by_+9} {bx},{by_+9}" fill="{R}"/><polygon points="{bx+232},{by_} {x0+tot},{by_} {x0+tot-14},{by_+9} {bx+218},{by_+9}" fill="{ash}" opacity=".45"/>'
    sb=""
    if sub:
        tt,w2=text("Inter-SemiBoldItalic.otf","COMBAT & PERFORMANCE",38,0,0,9)
        tt,_=text("Inter-SemiBoldItalic.otf","COMBAT & PERFORMANCE",38,(Wd-w2)/2,by_+68,9)
        sb=f'<path d="{tt}" fill="{ash}"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {Wd} {H}"><path d="{tb}" fill="{by}"/><path d="{ts}" fill="{ink}"/>{bar}{sb}</svg>',Wd,H
def mark(size=1024,scale=1.0,bg=True):
    s=size;fs=s*0.86*scale
    t,gs,cm,upm,hm=F("Inter-ExtraBoldItalic.otf");adv=hm[cm[ord("S")]][0]*fs/upm
    d,_=text("Inter-ExtraBoldItalic.otf","S",fs,(s-adv)/2,s*0.5+fs*0.3636,0)
    c=s/2
    sl=f'<polygon points="{c-s*.34*scale},{c+s*.36*scale} {c+s*.06*scale},{c+s*.36*scale} {c+s*.30*scale},{c+s*.30*scale+0} {c-s*.10*scale},{c+s*.30*scale+0}" fill="{R}" opacity="0"/>'
    bar=f'<polygon points="{c-s*.36*scale},{c+s*.37*scale} {c+s*.20*scale},{c+s*.37*scale} {c+s*.16*scale},{c+s*.43*scale} {c-s*.40*scale},{c+s*.43*scale}" fill="{R}"/>'
    bgs=f'<defs><radialGradient id="g" cx=".2" cy="1.05" r="1.1"><stop offset="0" stop-color="#7a0818"/><stop offset=".55" stop-color="#14070a"/><stop offset="1" stop-color="#050505"/></radialGradient></defs><rect width="{s}" height="{s}" fill="url(#g)"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s} {s}">{bgs}<path d="{d}" fill="{W}"/>{bar}</svg>'
os.makedirs(A,exist_ok=True)
for dk,n in((1,"dark"),(0,"light")):
    for sub,nn in((0,""),(1,"-combat-performance")):
        svg,w,h=lockup(dk,sub);open(f"{A}logo-bystanis{nn}-{n}.svg","w").write(svg)
        subprocess.run(["rsvg-convert","-w","2400",f"{A}logo-bystanis{nn}-{n}.svg","-o",f"/tmp/logo{nn}-{n}.png"])
open(A+"logo-mark.svg","w").write(mark(bg=False).replace('fill="#F4F4F5"','fill="#F4F4F5"'))
open("/tmp/icon.svg","w").write(mark(1024,1.0,True)); open("/tmp/icon_m.svg","w").write(mark(1024,0.78,True))
for sz,n,src in((512,"icon-512","/tmp/icon.svg"),(192,"icon-192","/tmp/icon.svg"),(180,"apple-touch-icon","/tmp/icon.svg"),(512,"icon-maskable-512","/tmp/icon_m.svg"),(32,"favicon-32","/tmp/icon.svg")):
    subprocess.run(["rsvg-convert","-w",str(sz),"-h",str(sz),src,"-o",f"dist/{n}.png"])
subprocess.run(["rsvg-convert","-w","1024","-h","1024","/tmp/icon.svg","-o","/tmp/icon1024.png"])
