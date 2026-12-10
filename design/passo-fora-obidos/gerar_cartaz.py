import math, random, base64, io
import numpy as np
from PIL import Image

W, H = 1080, 1350
random.seed(7); np.random.seed(7)

# ---------- palette ----------
BG1, BG2 = "#0C1A17", "#16332C"
CREAM, BEIGE, OLIVE, OLIVE_L = "#F3EAD8", "#D8C6A2", "#7E8646", "#A9AE6E"
TERRA, TERRA_D = "#E0703F", "#B8522A"
INK = "#0F211C"
SERIF = "'Playfair Display', serif"
SANS = "'Montserrat', sans-serif"

def f(x): return f"{x:.1f}".rstrip("0").rstrip(".")

def catmull(points, closed=False):
    pts = points[:]
    n = len(pts)
    d = f"M{f(pts[0][0])},{f(pts[0][1])}"
    rng = range(n) if closed else range(n-1)
    for i in rng:
        p0 = pts[(i-1) % n] if (closed or i > 0) else pts[i]
        p1 = pts[i]; p2 = pts[(i+1) % n]
        p3 = pts[(i+2) % n] if (closed or i+2 < n) else p2
        c1 = (p1[0]+(p2[0]-p0[0])/6, p1[1]+(p2[1]-p0[1])/6)
        c2 = (p2[0]-(p3[0]-p1[0])/6, p2[1]-(p3[1]-p1[1])/6)
        d += f" C{f(c1[0])},{f(c1[1])} {f(c2[0])},{f(c2[1])} {f(p2[0])},{f(p2[1])}"
    return d + (" Z" if closed else "")

def sample_catmull(pts, steps=30):
    out = []
    n = len(pts)
    for i in range(n-1):
        p0 = pts[i-1] if i > 0 else pts[i]; p1 = pts[i]; p2 = pts[i+1]
        p3 = pts[i+2] if i+2 < n else p2
        for s in range(steps):
            t = s/steps
            t2, t3 = t*t, t*t*t
            x = 0.5*((2*p1[0]) + (-p0[0]+p2[0])*t + (2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2 + (-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3)
            y = 0.5*((2*p1[1]) + (-p0[1]+p2[1])*t + (2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2 + (-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)
            out.append((x, y))
    out.append(pts[-1])
    return out

L = []  # svg chunks
def layer(name, body, extra=""):
    L.append(f'<g id="{name}" serif:id="{name}" inkscape:groupmode="layer" inkscape:label="{name}"{extra}>\n{body}\n</g>')

# ---------- 01 fundo ----------
defs = f'''<defs>
<linearGradient id="gBg" x1="0" y1="0" x2="0.35" y2="1">
 <stop offset="0" stop-color="{BG2}"/><stop offset="0.55" stop-color="#11271F"/><stop offset="1" stop-color="{BG1}"/></linearGradient>
<radialGradient id="gGlow" cx="0.72" cy="0.55" r="0.55">
 <stop offset="0" stop-color="#2A4A3C" stop-opacity="0.55"/><stop offset="1" stop-color="#2A4A3C" stop-opacity="0"/></radialGradient>
<radialGradient id="gVig" cx="0.5" cy="0.5" r="0.75">
 <stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.45"/></radialGradient>
<linearGradient id="gTown" x1="0" y1="0" x2="1" y2="1">
 <stop offset="0" stop-color="#25453A"/><stop offset="1" stop-color="#1A362D"/></linearGradient>
</defs>'''
layer("01_Fundo", f'''<rect width="{W}" height="{H}" fill="url(#gBg)"/>
<rect width="{W}" height="{H}" fill="url(#gGlow)"/>
<rect width="{W}" height="{H}" fill="url(#gVig)"/>''')

# ---------- 02 textura papel (raster, editable opacity) ----------
noise = np.random.rand(H, W)
blot = np.array(Image.fromarray((np.random.rand(H//60+1, W//60+1)*255).astype(np.uint8)).resize((W, H), Image.BICUBIC))/255.0
a = np.clip((noise**6)*120 + blot*30, 0, 255)
a = (np.round(a/12)*12).astype(np.uint8)
img = Image.new("LA", (W, H)); img.putdata([(236, int(v)) for v in a.flatten()])
buf = io.BytesIO(); img.save(buf, "PNG", optimize=True)
b64 = base64.b64encode(buf.getvalue()).decode()
layer("02_Textura_Papel", f'<image width="{W}" height="{H}" opacity="0.55" xlink:href="data:image/png;base64,{b64}"/>')

# ---------- 03 curvas topograficas ----------
def contour_set(cx, cy, r0, step, n, sx, sy, base_op, seed):
    rnd = random.Random(seed)
    harm = [(k, rnd.uniform(0, 2*math.pi), rnd.uniform(0.04, 0.11)/k**0.6) for k in (2, 3, 4, 5, 7)]
    out = []
    for i in range(n):
        r = r0 + i*step
        pts = []
        for j in range(72):
            t = 2*math.pi*j/72
            m = 1 + sum(amp*math.sin(k*t + ph + i*0.09) for k, ph, amp in harm)
            pts.append((cx + math.cos(t)*r*m*sx, cy + math.sin(t)*r*m*sy))
        major = (i % 5 == 4)
        op = base_op*(1.9 if major else 1)
        out.append(f'<path d="{catmull(pts, True)}" fill="none" stroke="{BEIGE}" stroke-width="{1.3 if major else 0.8}" stroke-opacity="{op:.3f}"/>')
    return "\n".join(out)
topo = contour_set(795, 760, 70, 30, 26, 0.78, 1.12, 0.15, 3)
topo += "\n" + contour_set(120, 140, 40, 26, 12, 1.2, 0.8, 0.05, 11)
topo += "\n" + contour_set(60, 1240, 30, 24, 9, 1.1, 0.9, 0.05, 19)
layer("03_Curvas_Topograficas", topo)

# ---------- 04 grelha cartografica ----------
PX, PY, PW, PH = 468, 410, 572, 700
g = [f'<rect x="{PX}" y="{PY}" width="{PW}" height="{PH}" fill="{CREAM}" fill-opacity="0.025" stroke="{CREAM}" stroke-opacity="0.28" stroke-width="1"/>',
     f'<rect x="{PX+8}" y="{PY+8}" width="{PW-16}" height="{PH-16}" fill="none" stroke="{CREAM}" stroke-opacity="0.12" stroke-width="0.8"/>']
for i in range(1, 9):
    x = PX + PW*i/9
    g.append(f'<line x1="{f(x)}" y1="{PY+8}" x2="{f(x)}" y2="{PY+PH-8}" stroke="{CREAM}" stroke-opacity="0.045"/>')
    g.append(f'<line x1="{f(x)}" y1="{PY}" x2="{f(x)}" y2="{PY+8}" stroke="{CREAM}" stroke-opacity="0.4"/>')
    g.append(f'<line x1="{f(x)}" y1="{PY+PH-8}" x2="{f(x)}" y2="{PY+PH}" stroke="{CREAM}" stroke-opacity="0.4"/>')
for i in range(1, 11):
    y = PY + PH*i/11
    g.append(f'<line x1="{PX+8}" y1="{f(y)}" x2="{PX+PW-8}" y2="{f(y)}" stroke="{CREAM}" stroke-opacity="0.045"/>')
    g.append(f'<line x1="{PX}" y1="{f(y)}" x2="{PX+8}" y2="{f(y)}" stroke="{CREAM}" stroke-opacity="0.4"/>')
    g.append(f'<line x1="{PX+PW-8}" y1="{f(y)}" x2="{PX+PW}" y2="{f(y)}" stroke="{CREAM}" stroke-opacity="0.4"/>')
g.append(f'<text x="{PX+PW-16}" y="{PY-10}" text-anchor="end" font-family="{SANS}" font-size="11" font-weight="500" letter-spacing="2" fill="{BEIGE}" fill-opacity="0.7">9°09′ W</text>')
g.append(f'<text transform="translate({PX-10},{PY+PH-20}) rotate(-90)" font-family="{SANS}" font-size="11" font-weight="500" letter-spacing="2" fill="{BEIGE}" fill-opacity="0.7">39°21′ N</text>')
g.append(f'<text x="{PX+22}" y="{PY+34}" font-family="{SANS}" font-size="11" font-weight="600" letter-spacing="2.4" fill="{TERRA}">ROTA 01</text>')
g.append(f'<text x="{PX+22}" y="{PY+52}" font-family="{SANS}" font-size="11" font-weight="500" letter-spacing="2" fill="{BEIGE}" fill-opacity="0.85">≈ 1,5 KM · 5 PARAGENS</text>')
layer("04_Grelha_Cartografica", "\n".join(g))

# ---------- 05 mapa obidos ----------
outline = [(770,465),(835,460),(870,500),(885,580),(900,680),(905,780),(890,880),(860,970),(820,1030),(790,1055),(760,1030),(720,960),(690,870),(680,770),(690,670),(710,580),(740,510)]
m = []
m.append(f'<path id="Vila_Area" d="{catmull(outline, True)}" fill="url(#gTown)" fill-opacity="0.96"/>')
# streets (faint)
streets = [
 [(745,1005),(735,890),(728,790),(734,670),(752,565)],
 [(842,995),(853,885),(860,775),(852,655),(836,560)],
 [(728,820),(806,812),(858,805)], [(733,660),(800,655),(852,650)],
 [(738,930),(806,915),(855,905)], [(752,580),(803,575),(838,572)],
 [(720,720),(800,705)], [(800,760),(860,740)]]
for s in streets:
    m.append(f'<path d="{catmull(s)}" fill="none" stroke="{BEIGE}" stroke-opacity="0.22" stroke-width="1.6" stroke-linecap="round"/>')
rua = [(790,1050),(797,980),(806,900),(808,820),(802,740),(798,660),(802,590),(805,530)]
m.append(f'<path id="Rua_Direita" d="{catmull(rua)}" fill="none" stroke="{BEIGE}" stroke-opacity="0.55" stroke-width="3.2" stroke-linecap="round"/>')
# Praça de Santa Maria + igreja
m.append(f'<rect x="733" y="737" width="44" height="30" rx="2" fill="{BEIGE}" fill-opacity="0.10" stroke="{BEIGE}" stroke-opacity="0.35" stroke-width="1"/>')
m.append(f'<g id="Igreja_Icone" fill="none" stroke="{CREAM}" stroke-opacity="0.75" stroke-width="1.3"><rect x="738" y="756" width="14" height="9"/><path d="M738,756 L745,750 L752,756 M745,750 V744 M742.5,746.5 H747.5"/></g>')
# walls: double stroke + towers
m.append(f'<path id="Muralha" d="{catmull(outline, True)}" fill="none" stroke="{CREAM}" stroke-width="5" stroke-opacity="0.85" stroke-linejoin="round"/>')
m.append(f'<path d="{catmull(outline, True)}" fill="none" stroke="{INK}" stroke-width="1.6" stroke-opacity="0.9"/>')
for (x, y) in outline[1:9] + outline[10:]:
    m.append(f'<rect x="{x-4.5}" y="{y-4.5}" width="9" height="9" fill="{CREAM}" fill-opacity="0.9" transform="rotate(12 {x} {y})"/>')
# castle
cast = "M762,472 H778 V466 H784 V472 H798 V466 H804 V472 H818 V466 H824 V472 H840 L846,522 H766 Z"
m.append(f'<g id="Castelo_Icone"><path d="{cast}" fill="#2C4C40" stroke="{CREAM}" stroke-width="1.6" stroke-opacity="0.9"/><rect x="820" y="478" width="18" height="18" fill="{CREAM}" fill-opacity="0.85"/><rect x="770" y="478" width="12" height="12" fill="{CREAM}" fill-opacity="0.6"/></g>')
# Porta da Vila marker on wall
m.append(f'<path d="M781,1055 a9,9 0 0 1 18,0 v6 h-18 z" fill="{INK}" stroke="{CREAM}" stroke-width="1.5"/>')
layer("05_Mapa_Obidos", "\n".join(m))

# ---------- 06 percurso ----------
route = [(790,1048),(797,980),(806,900),(808,820),(790,778),(760,758),(778,725),(800,690),(800,620),(803,560),(806,528),(835,532),(868,560),(882,620),(891,690),(896,780),(882,875),(854,960),(816,1020),(792,1044)]
r = []
r.append(f'<path id="Percurso_Sombra" d="{catmull(route)}" fill="none" stroke="{INK}" stroke-opacity="0.65" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>')
r.append(f'<path id="Percurso_Tracejado" d="{catmull(route)}" fill="none" stroke="{TERRA}" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round" stroke-linejoin="round"/>')
pts = sample_catmull(route, 40)
cum = [0]
for i in range(1, len(pts)): cum.append(cum[-1] + math.dist(pts[i-1], pts[i]))
total = cum[-1]
arrows = []
for frac in (0.11, 0.36, 0.52, 0.66, 0.86):
    tgt = frac*total
    i = next(k for k, c in enumerate(cum) if c >= tgt)
    (x0, y0), (x1, y1) = pts[i-1], pts[min(i+1, len(pts)-1)]
    ang = math.degrees(math.atan2(y1-y0, x1-x0))
    x, y = pts[i]
    arrows.append(f'<path d="M-6,-6 L3,0 L-6,6" transform="translate({f(x)},{f(y)}) rotate({f(ang)})" fill="none" stroke="{CREAM}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>')
r.append('<g id="Setas_Direcao">' + "".join(arrows) + "</g>")
def tag(x, y, txt):
    w = len(txt)*7.2 + 18
    return (f'<g><rect x="{f(x-w/2)}" y="{y-11}" width="{f(w)}" height="22" rx="11" fill="{INK}" stroke="{BEIGE}" stroke-opacity="0.5"/>'
            f'<text x="{x}" y="{y+4}" text-anchor="middle" font-family="{SANS}" font-size="11" font-weight="600" letter-spacing="1" fill="{BEIGE}">{txt}</text></g>')
r.append('<g id="Distancias">' + tag(850, 830, "≈ 300 m") + tag(745, 615, "≈ 300 m") + tag(955, 905, "≈ 900 m") + "</g>")
layer("06_Percurso", "\n".join(r))

# ---------- 07 pins ----------
PIN = "M0,0 C-5,-9 -16,-17 -16,-30 A16,16 0 1 1 16,-30 C16,-17 5,-9 0,0 Z"
pins_data = [(1,790,1048,True),(2,806,895,False),(3,758,758,False),(4,804,508,False),(5,892,690,False)]
p = []
for n, x, y, start in pins_data:
    fill = TERRA if start else CREAM
    num = CREAM if start else INK
    extra = ""
    if start:
        extra = (f'<circle cx="0" cy="0" r="14" fill="none" stroke="{TERRA}" stroke-opacity="0.6" stroke-width="1.5"/>'
                 f'<circle cx="0" cy="0" r="24" fill="none" stroke="{TERRA}" stroke-opacity="0.3" stroke-width="1"/>')
    p.append(f'''<g id="Pin_{n:02d}" transform="translate({x},{y})">{extra}
<ellipse cx="0" cy="1" rx="7" ry="2.6" fill="#000" fill-opacity="0.45"/>
<path d="{PIN}" fill="{fill}" stroke="{INK}" stroke-width="1.5"/>
<circle cx="0" cy="-30" r="11.5" fill="none" stroke="{num}" stroke-opacity="0.35" stroke-width="1"/>
<text x="0" y="-25" text-anchor="middle" font-family="{SANS}" font-size="14" font-weight="700" fill="{num}">{n}</text></g>''')
layer("07_Pins", "\n".join(p))

# ---------- 08 etiquetas ----------
def label(x, y, anchor, name_lines, sub, leader):
    out = [f'<path d="{leader}" fill="none" stroke="{BEIGE}" stroke-opacity="0.55" stroke-width="0.9"/>']
    yy = y
    for ln in name_lines:
        out.append(f'<text x="{x}" y="{yy}" text-anchor="{anchor}" font-family="{SANS}" font-size="13.5" font-weight="700" letter-spacing="1.8" fill="{CREAM}">{ln}</text>')
        yy += 17
    out.append(f'<text x="{x}" y="{yy+1}" text-anchor="{anchor}" font-family="{SERIF}" font-style="italic" font-size="14" fill="{BEIGE}">{sub}</text>')
    return "<g>" + "".join(out) + "</g>"
lb = [
 label(752, 1038, "end", ["PORTA DA VILA"], "Ponto de partida", "M772,1018 L758,1030"),
 label(690, 892, "end", ["RUA DIREITA"], "A rua principal", "M788,866 L700,887"),
 label(668, 712, "end", ["IGREJA DE", "SANTA MARIA"], "Praça de Santa Maria", "M741,728 L678,722"),
 label(866, 470, "start", ["CASTELO"], "Hoje Pousada", "M822,476 L858,466"),
 label(922, 650, "start", ["MURALHAS"], "Caminho de ronda", "M909,660 L921,655"),
]
layer("08_Etiquetas_Locais", "\n".join(lb))

# ---------- 09 elementos cartograficos ----------
cx, cy, R = 962, 168, 56
c = [f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="{BEIGE}" stroke-opacity="0.45"/>',
     f'<circle cx="{cx}" cy="{cy}" r="{R-8}" fill="none" stroke="{BEIGE}" stroke-opacity="0.25" stroke-dasharray="1 4"/>']
for k in range(72):
    a_ = math.radians(k*5); l = 7 if k % 9 == 0 else 3
    c.append(f'<line x1="{f(cx+math.sin(a_)*R)}" y1="{f(cy-math.cos(a_)*R)}" x2="{f(cx+math.sin(a_)*(R-l))}" y2="{f(cy-math.cos(a_)*(R-l))}" stroke="{BEIGE}" stroke-opacity="0.5" stroke-width="0.8"/>')
def star(len_, wid, rot, col_a, col_b):
    a_ = math.radians(rot)
    def pt(rr, ang): return (cx+math.sin(ang)*rr, cy-math.cos(ang)*rr)
    tip = pt(len_, a_); l_ = pt(wid, a_-math.pi/4); r_ = pt(wid, a_+math.pi/4)
    return (f'<path d="M{f(cx)},{f(cy)} L{f(tip[0])},{f(tip[1])} L{f(l_[0])},{f(l_[1])} Z" fill="{col_a}"/>'
            f'<path d="M{f(cx)},{f(cy)} L{f(tip[0])},{f(tip[1])} L{f(r_[0])},{f(r_[1])} Z" fill="{col_b}"/>')
for rot in (45, 135, 225, 315): c.append(star(30, 7, rot, BEIGE, "#8E8064"))
for rot in (90, 180, 270): c.append(star(44, 9, rot, CREAM, "#B9AD95"))
c.append(star(44, 9, 0, TERRA, TERRA_D))
c.append(f'<circle cx="{cx}" cy="{cy}" r="3" fill="{INK}" stroke="{CREAM}"/>')
c.append(f'<text x="{cx}" y="{cy-R-10}" text-anchor="middle" font-family="{SERIF}" font-size="20" font-weight="700" fill="{CREAM}">N</text>')
compass = '<g id="Rosa_dos_Ventos">' + "".join(c) + "</g>"
# scale bar (≈1,07 px por metro)
sx0, sy0, s100 = 905, 1078, 107
scale = (f'<g id="Escala"><rect x="{sx0}" y="{sy0}" width="{s100/2}" height="5" fill="{CREAM}"/><rect x="{sx0+s100/2}" y="{sy0}" width="{s100/2}" height="5" fill="none" stroke="{CREAM}"/>'
         f'<text x="{sx0}" y="{sy0-7}" font-family="{SANS}" font-size="10" font-weight="600" fill="{BEIGE}" text-anchor="middle">0</text>'
         f'<text x="{sx0+s100/2}" y="{sy0-7}" font-family="{SANS}" font-size="10" font-weight="600" fill="{BEIGE}" text-anchor="middle">50</text>'
         f'<text x="{sx0+s100}" y="{sy0-7}" font-family="{SANS}" font-size="10" font-weight="600" fill="{BEIGE}" text-anchor="middle">100 m</text></g>')
# start/end flag
flag = (f'<g id="Marcador_Inicio_Fim"><line x1="640" y1="1068" x2="640" y2="1098" stroke="{CREAM}" stroke-width="1.4"/>'
        f'<path d="M640,1068 h30 l-6,6 l6,6 h-30 z" fill="{TERRA}"/>'
        f'<text x="678" y="1081" font-family="{SANS}" font-size="10" font-weight="700" letter-spacing="1.6" fill="{CREAM}">INÍCIO / FIM</text></g>')
# directional flourish: arrow from title to map
flour = (f'<g id="Linha_Direcional"><path d="M330,392 C390,392 430,420 470,452" fill="none" stroke="{BEIGE}" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="2 5"/>'
         f'<path d="M462,446 L471,453 L461,457" fill="none" stroke="{BEIGE}" stroke-opacity="0.7" stroke-width="1.2"/></g>')
layer("09_Elementos_Cartograficos", compass + "\n" + scale + "\n" + flag)

# ---------- 10 titulo ----------
t = (f'<g id="Etiqueta"><rect x="72" y="86" width="336" height="34" rx="17" fill="none" stroke="{TERRA}" stroke-width="1.4"/>'
     f'<circle cx="92" cy="103" r="4" fill="{TERRA}"/>'
     f'<text x="106" y="108" font-family="{SANS}" font-size="13" font-weight="600" letter-spacing="2.6" fill="{CREAM}">PASSEIO GUIADO <tspan fill="{TERRA}">|</tspan> PASSO FORA</text></g>'
     f'<text id="Titulo" x="64" y="292" font-family="{SERIF}" font-size="168" font-weight="900" letter-spacing="2" fill="{CREAM}">ÓBIDOS</text>'
     f'<text id="Subtitulo" x="72" y="356" font-family="{SERIF}" font-style="italic" font-size="40" font-weight="400" fill="{BEIGE}">Uma vila, muitas histórias.</text>'
     f'<line x1="74" y1="392" x2="320" y2="392" stroke="{TERRA}" stroke-width="2"/>')
layer("10_Titulo", t)

# ---------- 11 informacao pratica ----------
ICON = {
 "cal": '<rect x="-10" y="-8" width="20" height="18" rx="2"/><path d="M-10,-2 H10 M-5,-12 V-5 M5,-12 V-5"/><circle cx="-4" cy="4" r="1" fill="currentColor"/><circle cx="1" cy="4" r="1" fill="currentColor"/>',
 "clock": '<circle cx="0" cy="0" r="10"/><path d="M0,-6 V0 L4.5,3"/>',
 "glass": '<path d="M-7,-11 H7 M-7,11 H7 M-5.5,-11 C-5.5,-3 5.5,-3 5.5,0 C5.5,3 -5.5,3 -5.5,11 M5.5,-11 C5.5,-3 -5.5,-3 -5.5,0 C-5.5,3 5.5,3 5.5,11"/>',
 "boot": '<path d="M-11,8 L-4,-6 L0,1 L3,-3 L11,8 Z"/><path d="M-6,-10 l2,-2 l2,2"/>',
 "ticket": '<path d="M-11,-7 H11 V-2.5 A2.5,2.5 0 0 0 11,2.5 V7 H-11 V2.5 A2.5,2.5 0 0 0 -11,-2.5 Z"/><path d="M3,-7 V7" stroke-dasharray="2 2"/>',
}
rows = [("cal", "DATA", ["DOMINGO, 17 DE JANEIRO"]), ("clock", "HORA", ["10H00"]),
        ("glass", "DURAÇÃO", ["2 HORAS"]), ("boot", "DIFICULDADE", ["FÁCIL"]), ("ticket", "PREÇO", None)]
info = [f'<text x="72" y="486" font-family="{SANS}" font-size="12" font-weight="700" letter-spacing="3" fill="{TERRA}">INFORMAÇÕES</text>',
        f'<line x1="222" y1="482" x2="420" y2="482" stroke="{BEIGE}" stroke-opacity="0.3"/>']
y = 548
for key, lab, val in rows:
    ic = f'<g transform="translate(98,{y})" fill="none" stroke="{BEIGE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" color="{BEIGE}">{ICON[key]}</g>'
    info.append(f'<g id="Info_{lab.title().replace("Çã","ca")}"><circle cx="98" cy="{y}" r="25" fill="{CREAM}" fill-opacity="0.04" stroke="{BEIGE}" stroke-opacity="0.35"/>{ic}')
    info.append(f'<text x="140" y="{y-7}" font-family="{SANS}" font-size="11.5" font-weight="600" letter-spacing="2.4" fill="{OLIVE_L}">{lab}</text>')
    if key == "ticket":
        info.append(f'<text x="140" y="{y+24}" font-family="{SERIF}" font-size="36" font-weight="900" fill="{TERRA}">12 €<tspan font-family="{SANS}" font-size="16" font-weight="600" letter-spacing="1.5" fill="{CREAM}" dx="8">/ PESSOA</tspan></text>')
    else:
        info.append(f'<text x="140" y="{y+17}" font-family="{SANS}" font-size="{19 if key=="cal" else 21}" font-weight="700" letter-spacing="0.6" fill="{CREAM}">{val[0]}</text>')
    if key == "boot":
        for k in range(3):
            info.append(f'<rect x="{218+k*16}" y="{y+5}" width="11" height="11" rx="5.5" fill="{TERRA if k==0 else "none"}" stroke="{TERRA if k==0 else BEIGE}" stroke-opacity="{1 if k==0 else 0.5}"/>')
    info.append("</g>")
    if key != "ticket":
        info.append(f'<line x1="140" y1="{y+40}" x2="420" y2="{y+40}" stroke="{BEIGE}" stroke-opacity="0.14"/>')
    y += 92
layer("11_Informacao_Pratica", "\n".join(info))

# ---------- 12 CTA ----------
cta = (f'<g id="Botao_CTA"><rect x="72" y="1162" width="496" height="80" rx="40" fill="{TERRA}"/>'
       f'<text x="112" y="1210" font-family="{SANS}" font-size="21" font-weight="700" letter-spacing="2.6" fill="{INK}">RESERVA O TEU LUGAR</text>'
       f'<circle cx="526" cy="1202" r="28" fill="{INK}"/>'
       f'<path d="M514,1202 H537 M529,1194 L537,1202 L529,1210" fill="none" stroke="{CREAM}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>'
       f'<g id="Texto_Inscricoes"><text x="604" y="1196" font-family="{SERIF}" font-style="italic" font-size="25" fill="{CREAM}">Inscrições através</text>'
       f'<text x="604" y="1228" font-family="{SERIF}" font-style="italic" font-size="25" fill="{CREAM}">do link na bio.</text>'
       f'<path d="M822,1222 V1196 M814,1203 L822,1195 L830,1203" fill="none" stroke="{TERRA}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>')
layer("12_CTA", cta)

# ---------- 13 marca ----------
mk = (f'<line x1="72" y1="1284" x2="1008" y2="1284" stroke="{BEIGE}" stroke-opacity="0.2"/>'
      f'<g id="Logotipo_Passo_Fora"><g fill="{TERRA}"><ellipse cx="80" cy="1310" rx="4.5" ry="7" transform="rotate(-12 80 1310)"/><ellipse cx="92" cy="1302" rx="4.5" ry="7" transform="rotate(12 92 1302)"/></g>'
      f'<text x="106" y="1313" font-family="{SANS}" font-size="13" font-weight="700" letter-spacing="3.5" fill="{CREAM}">PASSO FORA</text></g>'
      f'<text x="1008" y="1313" text-anchor="end" font-family="{SERIF}" font-style="italic" font-size="15" fill="{BEIGE}">Passeios guiados com história</text>')
layer("13_Marca", mk)

svg = (f'<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" '
       f'xmlns:serif="http://www.serif.com/" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" '
       f'width="{W}" height="{H}" viewBox="0 0 {W} {H}">\n<title>Passo Fora — Óbidos: Uma vila, muitas histórias</title>\n{defs}\n' + "\n".join(L) + "\n</svg>\n")
open("/home/user/Portfolio/design/passo-fora-obidos/passo-fora-obidos.svg", "w").write(svg)
print(len(svg)//1024, "KB")
