# Mapa v2: casa isométrica aconchegante, mais detalhada, nos 3 temas.
# Mesmo enquadramento do mapa v1 (as vagas dos marcadores continuam valendo).
import os, sys, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen2 as K
K.A, K.B, K.H, K.OX, K.OY = 18.0, 10.4, 18.0, 195.0, 150.0
P, pts, shade, Scene = K.P, K.pts, K.shade, K.Scene

def tema_cores(tema):
    base = dict(
        bg='#B7D99C', grama='#AED394', grama2='#9CC783', caminho='#EBDDBF', laje='#B08A6A',
        parede='#F7EFE3', parede_topo='#E6D6BF', rodape='#E2CFB4', parede_int='#FBF6EE',
        piso_q='#EFD3AB', piso_s='#E3C092', piso_b1='#E4F1F4', piso_b2='#CFE6EB', piso_c1='#F6EBD3', piso_c2='#EED9B0',
        tabua='rgba(150,100,50,.12)', madeira='#C99363', madeira2='#A9764B', branco='#FBFBFB', metal='#DDE3EA',
        azul='#7A9CC6', azul2='#5F82B3', mostarda='#F2B84B', salvia='#8DB48E', coral='#F28B6E', rosa='#F3B3C7', teal='#5BA8A0',
        janela='#BFE0F2', cortina='#F4D9A8', luz='#FFE7A8', tela='#2F3A55', texto='#3A4266', borda='rgba(60,40,20,.14)', escuro=False,
    )
    if tema == 'natal':
        base.update(bg='#EAF1F5', grama='#F1F6FA', grama2='#E2ECF3', caminho='#DCCDB5', cortina='#E8C2C2', coral='#C8324A', mostarda='#E9B949', salvia='#2E7D57')
    if tema == 'noite':
        base.update(
            bg='#141C38', grama='#2B4744', grama2='#233D3A', caminho='#7D7A74', laje='#4A3D3C',
            parede='#E6CFB2', parede_topo='#C9AF90', rodape='#B4977A', parede_int='#EAD5BB',
            parede_esq='#D4B998', parede_fun='#E2C7A5',
            piso_q='#C49D73', piso_s='#B99167', piso_b1='#B6C4CB', piso_b2='#A2B3BB', piso_c1='#D3BF9C', piso_c2='#C4A983',
            tabua='rgba(90,55,25,.14)', madeira='#A06E46', madeira2='#7E5538', branco='#ECE4D8', metal='#B3B9C4',
            azul='#55709C', azul2='#425D8A', mostarda='#E5A53A', salvia='#6A9472', coral='#D06F57', rosa='#D497AB', teal='#4A8A85',
            janela='#1E2A55', cortina='#D9B784', luz='#AFC6F0', tela='#1F2A44', borda='rgba(25,15,35,.25)',
        )
    if tema == 'neon':
        # Cyberpunk v2: grafite e petróleo, contraste âmbar (quente) x ciano (frio), rosa só em detalhes
        base.update(
            bg='#070B0F', grama='#0C1116', grama2='#131A21', caminho='#1A232C', laje='#11171D',
            parede='#141B23', parede_topo='#FFB000', rodape='#00E5FF', parede_int='#1A222C',
            parede_esq='#151C25', parede_fun='#19212B',
            piso_q='#161D26', piso_s='#141A22', piso_b1='#13202A', piso_b2='#172733', piso_c1='#171C24', piso_c2='#1C222B',
            tabua='rgba(0,229,255,.06)', madeira='#2A323C', madeira2='#1F262E', branco='#3A4450', metal='#4A5563',
            azul='#1E3A4A', azul2='#173040', mostarda='#FFB000', salvia='#00C2B8', coral='#FF2E88', rosa='#8A5CF6', teal='#0E5E66',
            janela='#00E5FF', cortina='#0F151C', luz='#FFB000', tela='#00E5FF', texto='#E6F7FF', borda='rgba(0,0,0,.45)', escuro=True,
        )
    return base

def casa(tema):
    c = tema_cores(tema)
    th = dict(edge=c['borda'], edge_w=0.7)
    if c['escuro']: th.update(top_edge='rgba(0,229,255,.55)', top_edge_w=0.6)
    sc = Scene(th)
    G = 'filter="url(#glow)"' if c['escuro'] else ''
    def box(*a, **k): sc.box(*a, **k)
    def flat(x0, y0, x1, y1, z, cor, op=1): sc.under.append(sc.poly([P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)], cor, extra=f'opacity="{op}"'))
    def raw(key, s): sc.raw(key, s)
    def parede_x(y0, y1, z0, z1, cor, op=1, extra=''):  # retângulo na parede esquerda (x=0)
        sc.back.append(sc.poly([P(0.02,y0,z0),P(0.02,y1,z0),P(0.02,y1,z1),P(0.02,y0,z1)], cor, extra=f'opacity="{op}" {extra}'))
    def parede_y(x0, x1, z0, z1, cor, op=1, extra=''):  # retângulo na parede do fundo (y=0)
        sc.back.append(sc.poly([P(x0,0.02,z0),P(x1,0.02,z0),P(x1,0.02,z1),P(x0,0.02,z1)], cor, extra=f'opacity="{op}" {extra}'))

    # ---------------- chão do mundo e quintal
    if tema == 'noite':
        sc.back.append(sc.poly([P(-3.5,-3.5,-0.5),P(30,-3.5,-0.5),P(30,30,-0.5),P(-3.5,30,-0.5)], c['grama']))
        rnd = random.Random(5)
        for _ in range(70):
            x, y = rnd.uniform(-4, 16), rnd.uniform(10.5, 18)
            a = P(x, y, -0.5); sc.back.append(f'<ellipse cx="{a[0]:.1f}" cy="{a[1]:.1f}" rx="{rnd.uniform(3,7):.1f}" ry="{rnd.uniform(1.5,3):.1f}" fill="{c["grama2"]}" opacity=".8"/>')
        # mata ao fundo, recortada contra o céu
        for t in [i*0.7 for i in range(-5, 45)]:
            for (x, y) in [(-3.5, t-3.5), (t-3.5, -3.5)]:
                a = P(x, y, -0.5); r = 10 + (hash((round(x,1), round(y,1))) % 9)
                sc.back.append(f'<circle cx="{a[0]:.1f}" cy="{a[1]-r*0.6:.1f}" r="{r}" fill="#1C3133"/>')
    elif not c['escuro']:
        sc.back.append(sc.poly([P(-12,-12,-0.5),P(24,-12,-0.5),P(24,26,-0.5),P(-12,26,-0.5)], c['grama']))
        rnd = random.Random(5)
        for _ in range(70):
            x, y = rnd.uniform(-4, 16), rnd.uniform(10.5, 18)
            a = P(x, y, -0.5); sc.back.append(f'<ellipse cx="{a[0]:.1f}" cy="{a[1]:.1f}" rx="{rnd.uniform(3,7):.1f}" ry="{rnd.uniform(1.5,3):.1f}" fill="{c["grama2"]}" opacity=".8"/>')
    else:
        # lote recortado: a cidade aparece atrás; borda com espessura de laje
        L0, L1 = -1.5, 15.0
        sc.back.append(sc.poly([P(L0,L1,-0.5),P(L1,L1,-0.5),P(L1,L1,-1.4),P(L0,L1,-1.4)], '#0A0F14'))
        sc.back.append(sc.poly([P(L1,L0,-0.5),P(L1,L1,-0.5),P(L1,L1,-1.4),P(L1,L0,-1.4)], '#0D131A'))
        sc.back.append(sc.poly([P(L0,L0,-0.5),P(L1,L0,-0.5),P(L1,L1,-0.5),P(L0,L1,-0.5)], c['grama'], 'rgba(0,229,255,.35)', 0.8))
        # calçada em placas ao redor da casa
        for i in range(-1, 15):
            for j in range(10, 13):
                sc.back.append(sc.poly([P(i,j,-0.5),P(i+1,j,-0.5),P(i+1,j+1,-0.5),P(i,j+1,-0.5)], '#151C24' if (i+j)%2 else '#121820', '#0A0E12', 0.8))
        # guia da calçada com faixa ciano
        a2, b2 = P(-1.5,13,-0.5), P(15,13,-0.5); sc.back.append(f'<line x1="{a2[0]:.1f}" y1="{a2[1]:.1f}" x2="{b2[0]:.1f}" y2="{b2[1]:.1f}" stroke="#00E5FF" stroke-width="1.6" opacity=".7" filter="url(#glow)"/>')
        # poças refletindo luz âmbar e ciano
        for (x, y, rx, cor) in [(4.5,14.6,34,'#FFB000'),(9.5,15.8,26,'#00E5FF'),(0.5,14.2,18,'#FF2E88'),(12.5,12.0,20,'#FFB000')]:
            a2 = P(x, y, -0.5); sc.back.append(f'<ellipse cx="{a2[0]:.1f}" cy="{a2[1]:.1f}" rx="{rx}" ry="{rx*0.38:.1f}" fill="{cor}" opacity=".14"/><ellipse cx="{a2[0]:.1f}" cy="{a2[1]:.1f}" rx="{rx*0.55:.1f}" ry="{rx*0.18:.1f}" fill="{cor}" opacity=".22"/>')
    # laje da casa
    sc.back.append(sc.boxsvg(0, 0, 10, 10, -0.5, 0, c['laje']))
    # caminho de pedras da porta até o portão
    for i, (x, y) in enumerate([(2.0,10.5),(2.2,11.3),(2.0,12.1),(2.4,12.9),(2.6,13.7)]):
        a = P(x, y, -0.48); sc.back.append(f'<ellipse cx="{a[0]:.1f}" cy="{a[1]:.1f}" rx="13" ry="6.5" fill="{c["caminho"]}"/>')

    # ---------------- pisos
    flat(0,0,5,5,0,c['piso_q']); flat(0,5,5,10,0,c['piso_s'])
    for i in range(1, 10):
        a, b = P(i*0.5,0,0), P(i*0.5,5,0); sc.under.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{c["tabua"]}" stroke-width="1"/>')
        a, b = P(i*0.5,5,0), P(i*0.5,10,0); sc.under.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{c["tabua"]}" stroke-width="1"/>')
    for i in range(10):  # azulejos do banheiro (xadrez)
        for j in range(8):
            flat(5+i*0.5, j*0.5, 5.5+i*0.5, 0.5+j*0.5, 0, c['piso_b1'] if (i+j)%2 else c['piso_b2'])
    for i in range(10):  # piso da cozinha (xadrez grande)
        for j in range(12):
            flat(5+i*0.5, 4+j*0.5, 5.5+i*0.5, 4.5+j*0.5, 0, c['piso_c1'] if (i+j)%2 else c['piso_c2'])

    # ---------------- paredes do fundo
    WH = 2.6
    sc.back.append(sc.boxsvg(-0.25,-0.25,0,10,0,WH,c['parede'], top=c['parede_topo'], glow=c['escuro']))
    sc.back.append(sc.boxsvg(0,-0.25,10,0,0,WH,c['parede'], top=c['parede_topo'], glow=c['escuro']))
    # faces internas em tons quentes (o sombreamento automático deixava cinza)
    face_esq = c.get('parede_esq', '#EFE2CF' if not c['escuro'] else '#1E1446')
    face_fun = c.get('parede_fun', '#F8EFE2' if not c['escuro'] else '#271A58')
    sc.back.append(sc.poly([P(0,0,0),P(0,10,0),P(0,10,WH),P(0,0,WH)], face_esq))
    sc.back.append(sc.poly([P(0,0,0),P(10,0,0),P(10,0,WH),P(0,0,WH)], face_fun))
    a, b = P(0,0,0), P(0,0,WH); sc.back.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{c["borda"]}" stroke-width="1"/>')
    parede_x(0, 10, 0, 0.18, c['rodape']); parede_y(0, 10, 0, 0.18, c['rodape'])
    # janelas com cortinas e luz entrando
    def janela_y(x0, x1):
        parede_y(x0-0.08, x1+0.08, 0.92, 2.08, c['branco'])
        parede_y(x0, x1, 1.0, 2.0, c['janela'], extra=G)
        parede_y((x0+x1)/2-0.03, (x0+x1)/2+0.03, 1.0, 2.0, c['branco'])
        parede_y(x0-0.3, x0+0.15, 0.85, 2.15, c['cortina']); parede_y(x1-0.15, x1+0.3, 0.85, 2.15, c['cortina'])
        if not c['escuro']: sc.under.append(sc.poly([P(x0,0.05,0.01),P(x1,0.05,0.01),P(x1+0.6,1.6,0.01),P(x0+0.6,1.6,0.01)], c['luz'], extra=f'opacity="{.2 if tema == "noite" else .35}"'))
    def janela_x(y0, y1):
        parede_x(y0-0.08, y1+0.08, 0.92, 2.08, c['branco'])
        parede_x(y0, y1, 1.0, 2.0, c['janela'], extra=G)
        parede_x((y0+y1)/2-0.03, (y0+y1)/2+0.03, 1.0, 2.0, c['branco'])
        parede_x(y0-0.3, y0+0.15, 0.85, 2.15, c['cortina']); parede_x(y1-0.15, y1+0.3, 0.85, 2.15, c['cortina'])
        if not c['escuro']: sc.under.append(sc.poly([P(0.05,y0,0.01),P(0.05,y1,0.01),P(1.6,y1+0.6,0.01),P(1.6,y0+0.6,0.01)], c['luz'], extra=f'opacity="{.2 if tema == "noite" else .35}"'))
    janela_y(1.6, 3.0); janela_y(8.2, 9.4); janela_x(6.6, 8.4)
    # quadros no quarto (parede esquerda) e relógio
    parede_x(0.9, 1.7, 1.5, 2.2, c['mostarda']); parede_x(1.0, 1.6, 1.58, 2.12, c['branco'])
    parede_x(1.95, 2.45, 1.65, 2.25, c['azul']); parede_x(2.02, 2.38, 1.72, 2.18, c['rosa'])
    parede_y(3.7, 4.6, 1.3, 2.1, c['salvia']);  # pôster
    # prateleira na sala (parede esquerda) com livros
    parede_x(5.3, 6.3, 1.55, 1.62, c['madeira2'])
    for i, cor in enumerate([c['coral'], c['azul'], c['mostarda'], c['salvia'], c['rosa']]):
        y = 5.38 + i*0.17; parede_x(y, y+0.13, 1.62, 1.62 + (0.32 if i % 2 else 0.26), cor)

    # ---------------- paredes internas (meia altura), com vãos de porta
    IW, T = 0.95, 0.12
    def wall_x(x, y0, y1):
        y = y0
        while y < y1-1e-6:
            ye = min(y+0.5, y1); box(x, y, x+T, ye, 0, IW, c['parede_int'], top=c['parede_topo'] if c['escuro'] else shade(c['parede_int'], .9)); y = ye
    def wall_y(y, x0, x1):
        x = x0
        while x < x1-1e-6:
            xe = min(x+0.5, x1); box(x, y, xe, y+T, 0, IW, c['parede_int'], top=c['parede_topo'] if c['escuro'] else shade(c['parede_int'], .9)); x = xe
    wall_x(5, 0, 1.6); wall_x(5, 2.8, 6.4); wall_x(5, 7.8, 10)
    wall_y(5, 0, 2.6); wall_y(5, 3.8, 5)
    wall_y(4, 5, 6.2); wall_y(4, 7.4, 10)

    # ---------------- QUARTO
    flat(2.0, 1.9, 4.3, 3.9, 0.01, c['salvia'], .75); flat(2.3, 2.2, 4.0, 3.6, 0.012, c['branco'], .35)
    box(0.04, 0.3, 0.3, 2.6, 0, 1.35, c['mostarda'])                       # cabeceira
    box(0.3, 0.3, 3.0, 2.6, 0, 0.45, c['madeira'])                         # estrado
    box(0.32, 0.32, 2.98, 2.58, 0.45, 0.7, c['branco'])                    # colchão
    box(1.3, 0.3, 3.04, 2.62, 0.7, 0.82, c['azul'])                        # manta
    box(2.5, 0.3, 2.7, 2.62, 0.82, 0.84, c['azul2'])                       # listra
    box(0.42, 0.5, 1.05, 1.35, 0.7, 0.92, c['branco']); box(0.42, 1.55, 1.05, 2.4, 0.7, 0.92, c['rosa'])  # travesseiros
    box(0.1, 2.85, 0.75, 3.5, 0, 0.6, c['madeira2'])                       # criado-mudo
    box(0.3, 3.05, 0.55, 3.3, 0.6, 0.75, c['branco'])                      # abajur base
    a = P(0.42, 3.17, 1.0)
    raw(0.75+3.5+0.05, f'<polygon points="{a[0]-7:.1f},{a[1]+6:.1f} {a[0]+7:.1f},{a[1]+6:.1f} {a[0]+5:.1f},{a[1]-3:.1f} {a[0]-5:.1f},{a[1]-3:.1f}" fill="{c["mostarda"]}"/>')
    if not c['escuro']: raw(0.1, f'<circle cx="{a[0]:.1f}" cy="{a[1]+8:.1f}" r="26" fill="url(#luzQuente)"/>')
    box(3.25, 0.1, 4.85, 0.85, 0.72, 0.82, c['madeira'])                   # escrivaninha
    for (x, y) in [(3.3,0.15),(4.72,0.15),(3.3,0.72),(4.72,0.72)]: box(x, y, x+0.1, y+0.1, 0, 0.72, c['madeira2'])
    box(3.6, 0.25, 4.3, 0.6, 0.82, 0.86, c['metal']); box(3.6, 0.22, 4.3, 0.28, 0.86, 1.25, c['tela'])  # notebook
    box(3.7, 1.05, 4.3, 1.6, 0.42, 0.5, c['coral']); box(3.7, 1.5, 4.3, 1.6, 0.5, 1.0, c['coral'])      # cadeira
    for (x, y) in [(3.75,1.1),(4.2,1.1),(3.75,1.5),(4.2,1.5)]: box(x, y, x+0.06, y+0.06, 0, 0.42, c['madeira2'])
    box(4.15, 3.95, 4.8, 4.6, 0, 0.5, c['teal']); box(4.2, 4.0, 4.75, 4.55, 0.5, 0.56, c['mostarda'])  # baú de brinquedos
    a = P(4.5, 4.3, 0.62); raw(4.8+4.6+0.1, f'<circle cx="{a[0]:.1f}" cy="{a[1]:.1f}" r="4" fill="{c["coral"]}"/>')

    # ---------------- BANHEIRO
    flat(6.3, 1.05, 7.3, 1.65, 0.01, c['rosa'], .9)                         # tapetinho
    box(7.6, 0.15, 9.85, 1.65, 0, 0.7, c['branco'])                         # banheira
    flat(7.78, 0.32, 9.67, 1.48, 0.71, '#9ED3EA' if not c['escuro'] else '#2DE2E6', .9)
    for (x, y, r) in [(8.3,0.7,4),(8.7,0.9,3),(9.1,0.6,3.5)]:
        a = P(x, y, 0.75); raw(9.85+1.65+0.1, f'<circle cx="{a[0]:.1f}" cy="{a[1]:.1f}" r="{r}" fill="#FFFFFF" opacity=".85"/>')
    box(5.3, 0.15, 5.9, 0.7, 0, 0.42, c['branco']); box(5.3, 0.12, 5.9, 0.32, 0.42, 0.95, c['branco'])  # vaso
    box(6.3, 0.1, 7.35, 0.72, 0, 0.88, c['madeira']); box(6.28, 0.08, 7.37, 0.74, 0.88, 0.95, c['branco'])  # pia
    a = P(6.82, 0.4, 0.96); raw(7.37+0.74+0.1, f'<ellipse cx="{a[0]:.1f}" cy="{a[1]:.1f}" rx="7" ry="3.5" fill="#B9D6E2"/>')
    parede_y(6.4, 7.25, 1.2, 2.05, c['madeira2']); parede_y(6.5, 7.15, 1.28, 1.97, '#CFEAF5' if not c['escuro'] else '#2DE2E6', extra=G)  # espelho
    parede_y(9.25, 9.7, 1.15, 1.95, c['coral']); parede_y(9.25, 9.7, 1.15, 1.3, c['branco'])  # toalha
    box(9.35, 3.4, 9.75, 3.8, 0, 0.35, c['coral'])
    a = P(9.55, 3.6, 0.75); raw(9.75+3.8+0.2, f'<circle cx="{a[0]:.1f}" cy="{a[1]:.1f}" r="8" fill="{c["salvia"]}"/>')

    # ---------------- COZINHA
    box(9.15, 4.3, 9.95, 8.0, 0, 0.92, c['salvia'])                         # armários
    for y in (5.2, 6.1, 7.0):
        a, b = P(9.15, y, 0.1), P(9.15, y, 0.85); raw(9.95+8.0+0.05, f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{shade(c["salvia"], .7)}" stroke-width="1.2"/>')
    box(9.1, 4.25, 9.97, 8.05, 0.92, 1.0, c['branco'])                      # tampo
    box(9.25, 4.6, 9.85, 5.9, 1.0, 1.02, c['tela'] if not c['escuro'] else '#130A2B')  # cooktop
    for (x, y) in [(9.42,4.95),(9.68,4.95),(9.42,5.55),(9.68,5.55)]:
        a = P(x, y, 1.03); raw(9.97+8.05+0.1, f'<ellipse cx="{a[0]:.1f}" cy="{a[1]:.1f}" rx="3.2" ry="1.8" fill="none" stroke="{"#E8E8E8" if not c["escuro"] else "#FF3EA5"}" stroke-width="1.2"/>')
    a = P(9.55, 7.1, 1.01); raw(9.97+8.05+0.1, f'<ellipse cx="{a[0]:.1f}" cy="{a[1]:.1f}" rx="7" ry="3.5" fill="#B9D6E2"/>')
    box(9.6, 7.0, 9.7, 7.1, 1.0, 1.35, c['metal'])                          # torneira
    box(9.05, 8.2, 9.95, 9.45, 0, 2.3, c['branco'] if not c['escuro'] else c['metal'])  # geladeira
    a, b = P(9.05, 8.45, 1.2), P(9.05, 8.45, 1.9); raw(9.95+9.45+0.05, f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{c["metal"] if not c["escuro"] else "#2DE2E6"}" stroke-width="2.4" stroke-linecap="round"/>')
    a, b = P(9.05, 8.2, 1.05), P(9.05, 9.45, 1.05); raw(9.95+9.45+0.05, f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{shade(c["branco"], .8)}" stroke-width="1"/>')
    flat(5.9, 5.7, 8.4, 8.0, 0.01, c['mostarda'], .45)                      # tapete da mesa
    box(6.2, 6.0, 8.1, 7.6, 0.72, 0.82, c['madeira'])                       # mesa
    for (x, y) in [(6.3,6.1),(7.9,6.1),(6.3,7.4),(7.9,7.4)]: box(x, y, x+0.1, y+0.1, 0, 0.72, c['madeira2'])
    for (x0, y0, x1, y1, bx0, by0, bx1, by1) in [(6.45,5.35,7.0,5.85, 6.45,5.35,7.0,5.45),(7.3,5.35,7.85,5.85, 7.3,5.35,7.85,5.45),
                                                (6.45,7.75,7.0,8.25, 6.45,8.15,7.0,8.25),(7.3,7.75,7.85,8.25, 7.3,8.15,7.85,8.25)]:
        box(x0, y0, x1, y1, 0.42, 0.5, c['coral']); box(bx0, by0, bx1, by1, 0.5, 0.95, c['coral'])
    a = P(7.15, 6.8, 0.86)
    raw(8.1+7.6+0.2, f'<ellipse cx="{a[0]:.1f}" cy="{a[1]:.1f}" rx="9" ry="4.5" fill="{c["branco"]}"/><circle cx="{a[0]-3:.1f}" cy="{a[1]-3:.1f}" r="3.2" fill="{c["coral"]}"/><circle cx="{a[0]+2.5:.1f}" cy="{a[1]-3.5:.1f}" r="3" fill="{c["mostarda"]}"/><circle cx="{a[0]:.1f}" cy="{a[1]-6:.1f}" r="2.8" fill="{c["salvia"]}"/>')

    # ---------------- SALA
    flat(1.4, 6.0, 3.9, 9.3, 0.01, c['coral'], .55)
    for i in range(1, 5): flat(1.4, 6.0 + i*0.66, 3.9, 6.0 + i*0.66 + 0.12, 0.012, c['mostarda'], .6)
    box(0.1, 5.8, 1.15, 9.2, 0, 0.42, c['teal'])                             # sofá base
    for y0 in (5.95, 7.05, 8.15): box(0.45, y0, 1.12, y0+1.0, 0.42, 0.58, shade(c['teal'], 1.12))  # assentos
    box(0.1, 5.8, 0.45, 9.2, 0.42, 1.12, c['teal'])                          # encosto
    box(0.1, 5.65, 1.15, 5.95, 0.42, 0.78, c['teal']); box(0.1, 9.05, 1.15, 9.35, 0.42, 0.78, c['teal'])  # braços
    box(0.48, 6.2, 0.75, 6.8, 0.58, 0.95, c['mostarda']); box(0.48, 8.3, 0.75, 8.9, 0.58, 0.95, c['rosa'])  # almofadas
    box(2.0, 6.9, 3.05, 8.2, 0.36, 0.44, c['madeira'])                       # mesa de centro
    for (x, y) in [(2.05,6.95),(2.92,6.95),(2.05,8.07),(2.92,8.07)]: box(x, y, x+0.08, y+0.08, 0, 0.36, c['madeira2'])
    box(2.25, 7.2, 2.7, 7.7, 0.44, 0.5, c['azul']); box(2.7, 7.75, 2.85, 7.9, 0.44, 0.62, c['branco'])  # livro e caneca
    box(4.2, 6.3, 4.85, 8.7, 0, 0.55, c['madeira2'])                          # rack
    box(4.55, 6.6, 4.68, 8.4, 0.55, 1.6, '#23272F' if not c['escuro'] else '#0A0618', top='#23272F' if not c['escuro'] else '#0A0618')
    raw(4.68+8.4+0.1, sc.poly([P(4.54,6.7,0.65),P(4.54,8.3,0.65),P(4.54,8.3,1.5),P(4.54,6.7,1.5)], '#3B4A63' if not c['escuro'] else '#2DE2E6', extra='opacity=".95" '+G))
    box(4.25, 6.4, 4.5, 6.65, 0.55, 0.95, c['salvia'])                       # vasinho no rack
    # luminária de chão com luz quente
    box(0.45, 9.45, 0.65, 9.65, 0, 0.06, c['madeira2'])
    a, b = P(0.55, 9.55, 0.06), P(0.55, 9.55, 1.7)
    raw(0.65+9.65+0.3, f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{c["madeira2"]}" stroke-width="2"/><polygon points="{b[0]-8:.1f},{b[1]+4:.1f} {b[0]+8:.1f},{b[1]+4:.1f} {b[0]+5:.1f},{b[1]-6:.1f} {b[0]-5:.1f},{b[1]-6:.1f}" fill="{c["mostarda"]}"/>')
    if not c['escuro']: raw(0.2, f'<circle cx="{b[0]:.1f}" cy="{b[1]+30:.1f}" r="42" fill="url(#luzQuente)"/>')
    # planta grande (ou árvore de natal)
    if tema == 'natal':
        a = P(4.4, 9.4, 0)
        tx, ty = a
        raw(4.4+9.4+0.5, f'<polygon points="{tx-18},{ty} {tx+18},{ty} {tx},{ty-44}" fill="#1E6B4A"/><polygon points="{tx-13},{ty-18} {tx+13},{ty-18} {tx},{ty-54}" fill="#24805A"/>'
            f'<circle cx="{tx-6}" cy="{ty-10}" r="2.6" fill="#E9B949"/><circle cx="{tx+7}" cy="{ty-17}" r="2.6" fill="#C8324A"/><circle cx="{tx-2}" cy="{ty-30}" r="2.6" fill="#C8324A"/><circle cx="{tx+4}" cy="{ty-38}" r="2.2" fill="#E9B949"/>'
            f'<polygon points="{tx},{ty-62} {tx+4},{ty-54} {tx-4},{ty-54}" fill="#E9B949"/>')
        box(3.7, 9.45, 4.05, 9.8, 0, 0.3, '#C8324A', top='#E05A70'); box(4.65, 9.0, 4.9, 9.25, 0, 0.25, '#3456D9', top='#5B79E8')
    else:
        box(4.2, 9.2, 4.65, 9.65, 0, 0.45, c['coral'])
        a = P(4.42, 9.42, 1.05)
        raw(4.65+9.65+0.2, f'<circle cx="{a[0]:.1f}" cy="{a[1]:.1f}" r="11" fill="{c["salvia"]}" {G}/><circle cx="{a[0]-7:.1f}" cy="{a[1]+5:.1f}" r="8" fill="{shade(c["salvia"], .85)}"/><circle cx="{a[0]+6:.1f}" cy="{a[1]-7:.1f}" r="7" fill="{shade(c["salvia"], 1.1)}"/>')
    # capacho na porta
    flat(1.6, 10.05, 2.6, 10.45, -0.45, c['madeira'], .9)

    # ---------------- LÁ FORA
    # canteiro de flores na frente da casa
    box(5.6, 10.25, 9.8, 10.85, -0.5, -0.4, c['madeira2'], top='#8A6A4A' if not c['escuro'] else '#2A1B55')
    rnd = random.Random(9)
    for i in range(12):
        x, y = 5.8 + i*0.34, 10.55 + rnd.uniform(-0.1, 0.1)
        a = P(x, y, -0.38)
        cor = [c['coral'], c['mostarda'], c['rosa'], c['branco']][i % 4] if tema != 'natal' else '#FFFFFF'
        raw(40 + i*0.01, f'<circle cx="{a[0]:.1f}" cy="{a[1]-2:.1f}" r="4" fill="{c["salvia"]}"/><circle cx="{a[0]:.1f}" cy="{a[1]-6:.1f}" r="3" fill="{cor}"/>')
    # casinha do cachorro
    DX, DY = 5.9, 11.9
    box(DX, DY, DX+1.0, DY+1.0, -0.5, 0.15, c['coral'] if tema != 'neon' else c['azul'])
    telhado = '#B0603F' if tema in ('classico', 'noite') else ('#FFFFFF' if tema == 'natal' else c['coral'])
    raw(DX+DY+2.06, sc.poly([P(DX,DY+1,0.15), P(DX+1,DY+1,0.15), P(DX+1,DY+0.5,0.7), P(DX,DY+0.5,0.7)], telhado)
        + sc.poly([P(DX+1,DY,0.15), P(DX+1,DY+1,0.15), P(DX+1,DY+0.5,0.7)], shade(telhado, .8)))
    a = P(DX+0.5, DY+1, -0.15); raw(DX+DY+2.07, f'<ellipse cx="{a[0]:.1f}" cy="{a[1]:.1f}" rx="5" ry="7" fill="#3A2A1A" opacity=".75"/>')
    a = P(DX+1.3, DY+1.4, -0.48); raw(DX+DY+2.5, f'<ellipse cx="{a[0]:.1f}" cy="{a[1]:.1f}" rx="6" ry="3" fill="{c["metal"]}"/><ellipse cx="{a[0]:.1f}" cy="{a[1]-1:.1f}" rx="4" ry="1.8" fill="{c["coral"]}"/>')
    # caixa de correio
    box(10.55, 12.4, 10.65, 12.5, -0.5, 0.5, c['madeira2']); box(10.35, 12.3, 10.85, 12.6, 0.5, 0.85, c['azul'] if tema != 'neon' else c['coral'])
    # cerca na frente
    for i in range(0, 24):
        x = -0.5 + i*0.5
        box(x, 14.2, x+0.12, 14.32, -0.5, 0.25, c['branco'] if not c['escuro'] else '#2DE2E6')
    box(-0.5, 14.22, 11.5, 14.3, 0.0, 0.08, c['branco'] if not c['escuro'] else '#2DE2E6')
    # árvore e arbustos
    if tema != 'neon':
        box(12.6, 11.6, 12.85, 11.85, -0.5, 1.0, '#8A5A3B')
        a = P(12.72, 11.72, 1.7); folha = {'classico': '#5DAA62', 'noite': '#2F5A4C'}.get(tema, '#2E7D57')
        neve = f'<ellipse cx="{a[0]:.1f}" cy="{a[1]-16:.1f}" rx="15" ry="7" fill="#FFFFFF"/>' if tema == 'natal' else ''
        raw(12.85+11.85+0.2, f'<circle cx="{a[0]:.1f}" cy="{a[1]:.1f}" r="24" fill="{folha}"/><circle cx="{a[0]-11:.1f}" cy="{a[1]+7:.1f}" r="15" fill="{shade(folha, .88)}"/><circle cx="{a[0]+10:.1f}" cy="{a[1]-6:.1f}" r="13" fill="{shade(folha, 1.12)}"/>{neve}')
        for (x, y) in [(11.2,10.6),(-0.2,12.9),(4.6,13.4)]:
            a = P(x, y, -0.3); raw(x+y, f'<circle cx="{a[0]:.1f}" cy="{a[1]:.1f}" r="9" fill="{folha}"/><circle cx="{a[0]+6:.1f}" cy="{a[1]+2:.1f}" r="7" fill="{shade(folha, .9)}"/>')
    if tema == 'neon':
        extras_neon(sc, c, parede_x, parede_y, box, flat, raw)
    if tema == 'noite':
        extras_noite(sc, c, parede_x, parede_y, box, flat, raw)
    return sc, c

def extras_noite(sc, c, parede_x, parede_y, box, flat, raw):
    # janelas: estrelas e lua vistas de dentro
    rnd = random.Random(3)
    for (x0, x1) in [(1.6, 3.0), (8.2, 9.4)]:
        for _ in range(5):
            q = P(rnd.uniform(x0+0.1, x1-0.1), 0.03, rnd.uniform(1.15, 1.9))
            sc.back.append(f'<circle cx="{q[0]:.1f}" cy="{q[1]:.1f}" r="0.9" fill="#FFF6D8"/>')
    q = P(0.03, 7.9, 1.7); sc.back.append(f'<circle cx="{q[0]:.1f}" cy="{q[1]:.1f}" r="4.5" fill="#FFF3C9"/><circle cx="{q[0]+2.2:.1f}" cy="{q[1]-1.4:.1f}" r="4" fill="#1E2A55"/>')
    # poças de luz quente: cada cômodo com abajur/luminária acesa
    for (x, y, r) in [(2.2, 2.4, 60), (2.5, 7.4, 64), (7.4, 6.8, 58), (7.5, 2.0, 44)]:
        q = P(x, y, 0); sc.under.append(f'<ellipse cx="{q[0]:.1f}" cy="{q[1]:.1f}" rx="{r}" ry="{r*0.58:.0f}" fill="url(#luzQuente)"/>')
    # pendente sobre a mesa de jantar
    a, b = P(7.15, 6.8, 2.7), P(7.15, 6.8, 1.75)
    raw(30, f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#5A4636" stroke-width="1"/>'
            f'<path d="M{b[0]-7:.1f},{b[1]+4:.1f} Q{b[0]:.1f},{b[1]-6:.1f} {b[0]+7:.1f},{b[1]+4:.1f} Z" fill="{c["mostarda"]}"/>'
            f'<ellipse cx="{b[0]:.1f}" cy="{b[1]+4:.1f}" rx="4" ry="1.6" fill="#FFF1C2"/><circle cx="{b[0]:.1f}" cy="{b[1]+12:.1f}" r="26" fill="url(#luzQuente)"/>')
    # luz da porta (arandela) e luz da janela caindo no quintal
    q = P(2.0, 10.0, 1.8)
    raw(26, f'<circle cx="{q[0]:.1f}" cy="{q[1]:.1f}" r="3.2" fill="#FFE6A3"/><circle cx="{q[0]:.1f}" cy="{q[1]+18:.1f}" r="38" fill="url(#luzQuente)"/>')
    for (x0, x1) in [(5.8, 9.6)]:
        sc.back.append(sc.poly([P(x0,10.05,-0.49),P(x1,10.05,-0.49),P(x1+0.3,11.6,-0.49),P(x0+0.3,11.6,-0.49)], '#FFD98A', extra='opacity=".10"'))
    # lanterninhas no varal entre o poste e a árvore
    p1, p2 = P(-0.4, 13.6, 1.2), P(12.6, 11.7, 1.4)
    cx, cy = (p1[0]+p2[0])/2, (p1[1]+p2[1])/2 + 28
    def bz(t): return ((1-t)**2*p1[0] + 2*t*(1-t)*cx + t*t*p2[0], (1-t)**2*p1[1] + 2*t*(1-t)*cy + t*t*p2[1])
    raw(45, f'<path d="M{p1[0]:.1f},{p1[1]:.1f} Q{cx:.1f},{cy:.1f} {p2[0]:.1f},{p2[1]:.1f}" stroke="#3A3A44" stroke-width="0.9" fill="none"/>'
            + ''.join(f'<circle cx="{bz(t)[0]:.1f}" cy="{bz(t)[1]+2.5:.1f}" r="2.6" fill="{["#FFD98A","#F7A86B","#FFE9B8"][i%3]}" filter="url(#glow)"/>' for i, t in enumerate([k/12 for k in range(1, 12)])))
    # vaga-lumes
    for _ in range(18):
        x, y = rnd.uniform(-2, 14), rnd.uniform(10.6, 17)
        q = P(x, y, rnd.uniform(0.2, 1.4))
        raw(46, f'<circle cx="{q[0]:.1f}" cy="{q[1]:.1f}" r="1.6" fill="#F4FF9E" filter="url(#glow)" opacity="{rnd.uniform(.6,1):.2f}"/>')


def extras_neon(sc, c, parede_x, parede_y, box, flat, raw):
    G = 'filter="url(#glow)"'
    # painéis nas paredes (linhas finas) e canos com braçadeiras
    for y in (1.0, 3.0, 4.6, 6.0, 9.0):
        a, b = P(0.02, y, 0.2), P(0.02, y, 2.55); sc.back.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#0B1015" stroke-width="1.2"/>')
    for x in (1.2, 4.0, 5.8, 7.8):
        a, b = P(x, 0.02, 0.2), P(x, 0.02, 2.55); sc.back.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#0B1015" stroke-width="1.2"/>')
    a, b = P(0.03, 0, 2.35), P(0.03, 10, 2.35); sc.back.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#2A333D" stroke-width="3.2" stroke-linecap="round"/>')
    a, b = P(0, 0.03, 2.2), P(10, 0.03, 2.2); sc.back.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#2A333D" stroke-width="3.2" stroke-linecap="round"/>')
    for t in (2, 5, 8):
        q = P(0.03, t, 2.35); sc.back.append(f'<rect x="{q[0]-1.5:.1f}" y="{q[1]-3:.1f}" width="3" height="6" fill="#FFB000" opacity=".8"/>')
        q = P(t, 0.03, 2.2); sc.back.append(f'<rect x="{q[0]-1.5:.1f}" y="{q[1]-3:.1f}" width="3" height="6" fill="#FFB000" opacity=".8"/>')
    # telas na parede do quarto e da sala (ciano, com linhas de "dados")
    for (y0, y1, z0, z1) in [(0.9, 2.2, 1.45, 2.15), (5.3, 6.3, 1.5, 2.1)]:
        parede_x(y0, y1, z0, z1, '#00E5FF', .85, G)
        for k in range(3):
            zz = z0 + 0.15 + k*0.17
            a, b = P(0.03, y0+0.12, zz), P(0.03, y0 + (y1-y0)*(0.5+0.15*k), zz)
            sc.back.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#063B45" stroke-width="1.4"/>')
    parede_y(3.7, 4.6, 1.3, 2.1, '#FF2E88', .85, G)          # pôster luminoso
    # fita de LED âmbar na base das paredes
    a, b, d = P(0.04, 10, 0.06), P(0.04, 0.04, 0.06), P(10, 0.04, 0.06)
    sc.back.append(f'<polyline points="{a[0]:.1f},{a[1]:.1f} {b[0]:.1f},{b[1]:.1f} {d[0]:.1f},{d[1]:.1f}" fill="none" stroke="#FFB000" stroke-width="2" {G}/>')
    # luz âmbar sob a cama e o sofá, ciano sob a mesa
    for (x0, y0, x1, y1, cor) in [(0.2,0.2,3.1,2.7,'#FFB000'),(0.0,5.6,1.3,9.4,'#FFB000'),(6.0,5.8,8.3,7.8,'#00E5FF')]:
        sc.under.append(sc.poly([P(x0,y0,0.01),P(x1,y0,0.01),P(x1,y1,0.01),P(x0,y1,0.01)], cor, extra='opacity=".28" filter="url(#bigglow)"'))
    # brilho dos abajures (âmbar)
    for (x, y, z, r) in [(0.42, 3.17, 1.0, 24), (0.55, 9.55, 1.7, 36)]:
        q = P(x, y, z); raw(0.15, f'<circle cx="{q[0]:.1f}" cy="{q[1]+8:.1f}" r="{r}" fill="url(#luzAmbar)"/>')
    # holograma sobre a mesa: cone de luz + esfera em linhas
    q = P(7.15, 6.8, 0.86)
    raw(30, f'<polygon points="{q[0]-12:.1f},{q[1]:.1f} {q[0]+12:.1f},{q[1]:.1f} {q[0]+6:.1f},{q[1]-30:.1f} {q[0]-6:.1f},{q[1]-30:.1f}" fill="#00E5FF" opacity=".12"/>'
            f'<circle cx="{q[0]:.1f}" cy="{q[1]-34:.1f}" r="7" fill="none" stroke="#00E5FF" stroke-width="1.2" {G}/><ellipse cx="{q[0]:.1f}" cy="{q[1]-34:.1f}" rx="7" ry="2.6" fill="none" stroke="#00E5FF" stroke-width="1"/>')
    # letreiro luminoso no quintal (totem) com "RUMO" em âmbar
    box(12.0, 5.6, 12.25, 5.85, -0.5, 2.4, '#1F262E')
    a1, a2 = P(11.0, 9.3, 2.0), P(11.0, 10.4, 2.0)
    q = P(11.0, 9.3, 3.1)
    raw(40, sc.poly([P(12.0,5.2,1.9), P(12.0,6.5,1.9), P(12.0,6.5,3.2), P(12.0,5.2,3.2)], '#0C1116', '#FFB000', 1.4, G)
            + f'<g transform="matrix(1,-0.578,0,1,{P(12.0,6.35,2.25)[0]:.1f},{P(12.0,6.35,2.25)[1]:.1f})"><text x="0" y="0" font-family="Chakra Petch,Arial,sans-serif" font-weight="700" font-size="14" fill="#FFE2A0" stroke="#FFB000" stroke-width=".8" {G}>RUMO</text></g>')
    # máquina de venda na calçada
    box(13.2, 9.0, 14.0, 9.7, -0.5, 1.5, '#1F262E', top='#2A333D')
    raw(41, sc.poly([P(14.0,9.1,-0.2),P(14.0,9.6,-0.2),P(14.0,9.6,1.3),P(14.0,9.1,1.3)], '#00E5FF', extra='opacity=".85" ' + G)
            + sc.poly([P(13.3,9.71,0.6),P(13.9,9.71,0.6),P(13.9,9.71,1.3),P(13.3,9.71,1.3)], '#FF2E88', extra='opacity=".8"'))
    # vapor saindo do bueiro
    q = P(8.0, 12.2, -0.5)
    raw(42, f'<ellipse cx="{q[0]:.1f}" cy="{q[1]:.1f}" rx="9" ry="4" fill="#2A333D"/>'
            + ''.join(f'<ellipse cx="{q[0]+dx:.1f}" cy="{q[1]-dy:.1f}" rx="{rx}" ry="{rx*0.7:.1f}" fill="#9FB3C2" opacity="{op}" filter="url(#bigglow)"/>' for dx, dy, rx, op in [(0,10,10,.18),(4,24,13,.14),(-3,40,15,.1)]))
    # poste com luz âmbar
    a, b = P(13.2, 12.8, -0.5), P(13.2, 12.8, 3.2)
    raw(43, f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#2A333D" stroke-width="4"/><line x1="{b[0]:.1f}" y1="{b[1]:.1f}" x2="{b[0]-20:.1f}" y2="{b[1]+6:.1f}" stroke="#2A333D" stroke-width="4"/>'
            f'<circle cx="{b[0]-20:.1f}" cy="{b[1]+8:.1f}" r="5" fill="#FFE2A0" {G}/><polygon points="{b[0]-20:.1f},{b[1]+10:.1f} {b[0]-52:.1f},{a[1]+10:.1f} {b[0]+12:.1f},{a[1]+14:.1f}" fill="#FFB000" opacity=".09"/>')

def fundo_neon():
    rnd = random.Random(21)
    s = '<rect width="390" height="596" fill="url(#ceuNeon)"/>'
    # prédios ao fundo em silhuetas, com janelas desfocadas
    for camada, (cor, alt0, alt1, op) in enumerate([('#0E1A22', 60, 150, 1), ('#0B141B', 90, 210, 1)]):
        x = -10
        while x < 400:
            w = rnd.uniform(28, 60); h = rnd.uniform(alt0, alt1); y = 230 - h + camada*30
            s += f'<rect x="{x:.0f}" y="{y:.0f}" width="{w:.0f}" height="{600-y:.0f}" fill="{cor}"/>'
            jan = ''
            for jx in range(int(x)+5, int(x+w)-4, 7):
                for jy in range(int(y)+6, 596, 9):
                    if rnd.random() < 0.28:
                        jan += f'<rect x="{jx}" y="{jy}" width="3" height="4" fill="{rnd.choice(["#FFB000","#FFB000","#00E5FF","#FF2E88"])}" opacity="{rnd.uniform(.35,.9):.2f}"/>'
            s += f'<g filter="url(#winblur)">{jan}</g>'
            if rnd.random() < 0.25:  # luz de topo
                s += f'<circle cx="{x+w/2:.0f}" cy="{y-3:.0f}" r="2" fill="#FF2E88" filter="url(#glow)"/>'
            x += w + rnd.uniform(2, 10)
    # névoa em faixas
    s += '<rect x="0" y="150" width="390" height="120" fill="url(#nevoa)"/>'
    # outdoor holográfico ao longe
    s += '<g filter="url(#glow)" opacity=".85"><rect x="292" y="62" width="58" height="34" rx="3" fill="none" stroke="#00E5FF" stroke-width="1.5"/><rect x="298" y="68" width="46" height="5" fill="#00E5FF" opacity=".7"/><rect x="298" y="77" width="30" height="5" fill="#FFB000" opacity=".8"/><rect x="298" y="86" width="38" height="4" fill="#00E5FF" opacity=".5"/></g>'
    return s

DEFS = '''<defs>
<filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="bigglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="winblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.8"/></filter>
<radialGradient id="luzAmbar"><stop offset="0" stop-color="#FFB000" stop-opacity=".45"/><stop offset="1" stop-color="#FFB000" stop-opacity="0"/></radialGradient>
<linearGradient id="ceuNeon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03070A"/><stop offset=".35" stop-color="#0A1820"/><stop offset=".55" stop-color="#102630"/><stop offset=".75" stop-color="#070B0F"/></linearGradient>
<linearGradient id="nevoa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FA8B8" stop-opacity="0"/><stop offset=".5" stop-color="#5FA8B8" stop-opacity=".12"/><stop offset="1" stop-color="#5FA8B8" stop-opacity="0"/></linearGradient>
<linearGradient id="ceuNoite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1230"/><stop offset=".25" stop-color="#1B2552"/><stop offset=".4" stop-color="#2C3A6E"/></linearGradient>
<radialGradient id="luzQuente"><stop offset="0" stop-color="#FFD98A" stop-opacity=".55"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05030F"/><stop offset=".22" stop-color="#2A0B45"/><stop offset=".34" stop-color="#5A1259"/><stop offset=".5" stop-color="#0D0820"/></linearGradient>
<pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#FFFFFF" opacity=".03"/></pattern>
</defs>'''

def mapa_svg(tema):
    sc, c = casa(tema)
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 70 390 380" width="390" height="380">{DEFS}'
    s += f'<rect width="390" height="596" fill="{c["bg"]}"/>'
    if tema == 'neon':
        s += fundo_neon()
    if tema == 'noite':
        rnd = random.Random(17)
        s += '<rect width="390" height="596" fill="url(#ceuNoite)"/>'
        for _ in range(90):
            x, y = rnd.uniform(0, 390), rnd.uniform(70, 230)
            s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([.6,.8,1,1.3])}" fill="#FFF8E1" opacity="{rnd.uniform(.4,1):.2f}"/>'
        s += '<circle cx="330" cy="112" r="30" fill="#FFF3C9" opacity=".12"/><circle cx="330" cy="112" r="15" fill="#FFF3C9"/><circle cx="337" cy="107" r="13" fill="#24306A"/>'
    s += sc.render()
    if tema == 'natal':
        rnd = random.Random(11)
        for _ in range(60):
            s += f'<circle cx="{rnd.uniform(0,390):.0f}" cy="{rnd.uniform(0,596):.0f}" r="{rnd.choice([1.5,2,2.5])}" fill="#FFFFFF" opacity="{rnd.uniform(.6,.95):.2f}"/>'
        # pisca-pisca no alto das paredes
        for i in range(21):
            a = P(i*0.5, 0, 2.65); s += f'<circle cx="{a[0]:.1f}" cy="{a[1]+3:.1f}" r="2.4" fill="{["#C8324A","#E9B949","#2E7D57"][i%3]}"/>'
            a = P(0, i*0.5, 2.65); s += f'<circle cx="{a[0]:.1f}" cy="{a[1]+3:.1f}" r="2.4" fill="{["#E9B949","#C8324A","#2E7D57"][i%3]}"/>'
        # boneco de neve no quintal
        sx, sy = P(9.4, 13.3, -0.5)
        s += (f'<ellipse cx="{sx:.1f}" cy="{sy:.1f}" rx="16" ry="6" fill="#000" opacity=".08"/><circle cx="{sx:.1f}" cy="{sy-12:.1f}" r="13" fill="#fff"/><circle cx="{sx:.1f}" cy="{sy-31:.1f}" r="9" fill="#fff"/>'
              f'<rect x="{sx-10:.1f}" y="{sy-24:.1f}" width="20" height="4" rx="2" fill="#C8324A"/><circle cx="{sx-3:.1f}" cy="{sy-33:.1f}" r="1.4" fill="#3A4266"/><circle cx="{sx+3:.1f}" cy="{sy-33:.1f}" r="1.4" fill="#3A4266"/>'
              f'<polygon points="{sx:.1f},{sy-31:.1f} {sx+8:.1f},{sy-29:.1f} {sx:.1f},{sy-28:.1f}" fill="#F28C28"/><rect x="{sx-7:.1f}" y="{sy-42:.1f}" width="14" height="3" fill="#3A4266"/><rect x="{sx-5:.1f}" y="{sy-50:.1f}" width="10" height="9" fill="#3A4266"/>')
    if tema == 'neon':
        rnd = random.Random(7)
        for _ in range(80):
            x, y = rnd.uniform(-20, 400), rnd.uniform(0, 596); L = rnd.uniform(8, 16)
            s += f'<line x1="{x:.0f}" y1="{y:.0f}" x2="{x-L*0.2:.0f}" y2="{y+L:.0f}" stroke="#BFEFFF" stroke-width="0.8" opacity="{rnd.uniform(.10,.25):.2f}"/>'
        s += '<rect width="390" height="596" fill="url(#scan)"/>'
    return s + '</svg>'

if __name__ == '__main__':
    for t in ['classico', 'natal', 'noite']:
        open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'mapa-{t}.svg'), 'w').write(mapa_svg(t))
    print('ok')
