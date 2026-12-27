import subprocess, os
TEAL="#0B1F24"; TEAL2="#1B3B45"; SAND="#D9A94A"; CREAM="#F6EFE3"

def svg(name, w, h, body):
    open(name+".svg","w").write(
      f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{body}</svg>')

# 1 — Arabic lettering only
w,h=1800,780
body=f'''
<g>
  <text x="900" y="380" text-anchor="middle" font-family="Noto Kufi Arabic" font-weight="900"
        font-size="300" fill="{TEAL}">وِجهة</text>
  <rect x="560" y="540" width="680" height="9" rx="4.5" fill="{SAND}"/>
  <circle cx="540" cy="544" r="15" fill="{SAND}"/>
  <text x="900" y="690" text-anchor="middle" font-family="Liberation Sans" font-weight="bold"
        font-size="70" letter-spacing="30" fill="{TEAL2}">WEGHA</text>
</g>'''
svg("wegha-ar-lockup", w, h, body)

w2=900
body=f'''
<g>
  <rect x="80" y="80" width="740" height="740" rx="210" fill="{TEAL}"/>
  <text x="450" y="585" text-anchor="middle" font-family="Noto Kufi Arabic" font-weight="900"
        font-size="300" fill="{CREAM}">وجه</text>
  <circle cx="650" cy="250" r="30" fill="{SAND}"/>
</g>'''
svg("wegha-ar-mark", w2, w2, body)

# 2 — Egyptian sun + felucca
def sun_boat(cx, cy, s):
    p=[]
    p.append(f'<circle cx="{cx}" cy="{cy-150*s}" r="{140*s}" fill="{SAND}"/>')
    # mast
    p.append(f'<rect x="{cx+18*s}" y="{cy-235*s}" width="{16*s}" height="{310*s}" fill="{TEAL}"/>')
    # lateen sail (curved luff)
    p.append(f'<path d="M {cx+34*s} {cy-230*s} C {cx-60*s} {cy-120*s} {cx-150*s} {cy-10*s} {cx-215*s} {cy+70*s} L {cx+34*s} {cy+70*s} Z" fill="{TEAL}"/>')
    # hull
    p.append(f'<path d="M {cx-300*s} {cy+70*s} C {cx-160*s} {cy+215*s} {cx+160*s} {cy+215*s} {cx+300*s} {cy+70*s} C {cx+150*s} {cy+108*s} {cx-150*s} {cy+108*s} {cx-300*s} {cy+70*s} Z" fill="{TEAL}"/>')
    # mast on top
    p.append(f'<rect x="{cx+14*s}" y="{cy-240*s}" width="{22*s}" height="{190*s}" fill="{TEAL}"/>')
    p.append(f'<rect x="{cx-330*s}" y="{cy+220*s}" width="{660*s}" height="{13*s}" rx="{6*s}" fill="{TEAL}" opacity=".8"/>')
    p.append(f'<rect x="{cx-215*s}" y="{cy+268*s}" width="{430*s}" height="{11*s}" rx="{5*s}" fill="{TEAL}" opacity=".4"/>')
    return "".join(p)

w,h=1800,960
body=f'''<g>
  {sun_boat(900, 250, 0.92)}
  <text x="900" y="740" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700"
        font-size="240" fill="{TEAL}">وِجهة</text>
  <text x="900" y="895" text-anchor="middle" font-family="Liberation Sans" font-weight="bold"
        font-size="64" letter-spacing="28" fill="{TEAL2}">WEGHA</text>
</g>'''
svg("wegha-egy-lockup", w, h, body)

w2=900
body=f'<g>{sun_boat(450, 430, 0.95)}</g>'
svg("wegha-egy-mark", w2, w2, body)

# 3 — modern English, mountain A
w,h=1800,780
body=f'''
<g>
  <text x="140" y="360" font-family="Liberation Sans" font-weight="bold" font-size="290"
        letter-spacing="14" fill="{TEAL}">WEGH</text>
  <g transform="translate(1280,55)">
    <circle cx="195" cy="40" r="72" fill="{SAND}"/>
    <path d="M 40 285 L 195 30 L 350 285" fill="none" stroke="{TEAL}" stroke-width="54" stroke-linejoin="miter"/>
    <rect x="82" y="186" width="226" height="44" fill="{TEAL}"/>
  </g>
  <rect x="140" y="450" width="1520" height="8" rx="4" fill="{SAND}"/>
  <text x="900" y="600" text-anchor="middle" font-family="Noto Kufi Arabic" font-weight="900" font-size="112" fill="{TEAL2}">وِجهة</text>
</g>'''
svg("wegha-en-lockup", w, h, body)

w2=900
body=f'''<g>
  <circle cx="450" cy="250" r="150" fill="{SAND}"/>
  <path d="M 250 720 L 450 200 L 650 720" fill="none" stroke="{TEAL}" stroke-width="92" stroke-linejoin="miter"/>
  <rect x="320" y="480" width="260" height="66" fill="{TEAL}"/>
</g>'''
svg("wegha-en-mark", w2, w2, body)

for f in sorted(x[:-4] for x in os.listdir('.') if x.endswith('.svg')):
    subprocess.run(["magick","-background","none","-density","192",f+".svg","-resize","200%",f+".png"],check=True)
print("ok")
