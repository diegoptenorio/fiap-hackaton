# Versao Web (desktop 1440x900) - Rumo
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import gen2 as K
import gen_pais as PZ

OUT = pathlib.Path(__file__).parent.parent / "web.html"
ic, ix = K.ic, PZ.ix

CSS = r"""
body{padding:56px 64px 96px}
.wframe{width:1440px}
.web{width:1440px;height:900px;position:relative;overflow:hidden;border-radius:14px;background:var(--bg);color:var(--ink);font-family:var(--font-body);box-shadow:0 30px 60px rgba(28,36,64,.25);
  --bg:#EEF2F7;--surface:#FFFFFF;--surface-2:#F1F4F9;--ink:#1C2440;--muted:#56607E;--primary:#3456D9;--on-primary:#fff;--accent:#FFB020;--on-accent:#1C2440;
  --success:#12805F;--school:#7247D1;--sched:#0E7490;--line:#DCE2EC;--shadow:0 4px 14px rgba(28,36,64,.08);--tab-bg:#fff}
.browser{height:40px;background:#E3E7EF;display:flex;align-items:center;gap:8px;padding:0 16px}
.browser i{width:12px;height:12px;border-radius:50%;background:#C5CBD8;display:block}
.browser .url{margin-left:16px;flex:0 0 420px;height:26px;border-radius:8px;background:#fff;font-size:13px;color:#56607E;display:flex;align-items:center;padding:0 12px}
.app{position:absolute;top:40px;left:0;right:0;bottom:0;display:flex}
/* sidebar pais */
.side{width:240px;background:var(--surface);border-right:1px solid var(--line);padding:22px 16px;display:flex;flex-direction:column;gap:4px}
.side .logo{font-size:24px;margin:0 8px 22px}
.side .logo i{width:34px;height:34px}
.nav{display:flex;align-items:center;gap:12px;min-height:46px;padding:0 12px;border-radius:12px;font-weight:700;font-size:15px;color:var(--muted)}
.nav svg{width:22px;height:22px}
.nav.on{background:color-mix(in srgb,var(--primary) 12%,transparent);color:var(--primary)}
.nav .n{margin-left:auto;background:#D92D4B;color:#fff;border-radius:10px;font-size:12px;padding:1px 7px}
.side .me{margin-top:auto;display:flex;align-items:center;gap:10px;padding:10px;border-radius:14px;background:var(--surface-2)}
.side .me i{width:38px;height:38px;border-radius:12px;background:#B35F8A;color:#fff;display:grid;place-items:center;font-style:normal;font-family:var(--font-display);font-weight:700}
.side .me b{display:block;font-size:14px}.side .me span{font-size:12px;color:var(--muted)}
.main{flex:1;padding:26px 32px;overflow:hidden;position:relative}
.mtop{display:flex;align-items:center;gap:16px;margin-bottom:20px}
.mtop h1{font-family:var(--font-display);font-size:28px;font-weight:700;line-height:1.1}
.mtop h1 small{display:block;font-family:var(--font-body);font-size:15px;font-weight:400;color:var(--muted);margin-top:4px}
.mtop .sp{flex:1}
.wbtn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border-radius:12px;background:var(--primary);color:#fff;font-weight:800;font-size:15px}
.wbtn svg{width:20px;height:20px}
.wbtn.ghost{background:var(--surface);color:var(--ink);box-shadow:var(--shadow)}
.wbtn.green{background:var(--success)}
.grid{display:grid;gap:20px}
.panel{background:var(--surface);border-radius:20px;padding:20px;box-shadow:var(--shadow)}
.panel h3{font-size:16px;font-weight:700;display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.panel h3 a{font-size:14px;color:var(--primary)}
.kidhead{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.kidhead i{width:44px;height:44px;border-radius:14px;color:#fff;display:grid;place-items:center;font-style:normal;font-family:var(--font-display);font-weight:700;font-size:18px}
.kidhead b{font-family:var(--font-display);font-size:20px;display:block}
.kidhead span{font-size:14px;color:var(--muted)}
.minis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px}
.mini{background:var(--surface-2);border-radius:14px;padding:12px}
.mini b{font-family:var(--font-display);font-size:26px;display:block;line-height:1}
.mini span{font-size:13px;color:var(--muted);font-weight:700;display:flex;align-items:center;gap:6px;margin-top:6px}
.mini span i{width:10px;height:10px;border-radius:3px;display:block}
.skills{display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;margin-top:16px}
.skills div{font-size:13px;font-weight:700}
.skills div span{float:right;color:var(--muted);font-weight:400}
table.t{width:100%;border-collapse:collapse;font-size:15px}
table.t th{text-align:left;font-size:13px;color:var(--muted);font-weight:700;padding:0 12px 10px;border-bottom:1px solid var(--line)}
table.t td{padding:12px;border-bottom:1px solid var(--line);vertical-align:middle}
table.t tr.sel td{background:color-mix(in srgb,var(--primary) 6%,var(--surface))}
.tcell{display:flex;align-items:center;gap:12px}
.tcell .e{width:40px;height:40px;border-radius:12px;background:var(--surface-2);display:grid;place-items:center;font-size:22px;flex:none}
.tcell b{display:block}.tcell span{font-size:13px;color:var(--muted)}
.kb{width:26px;height:26px;border-radius:8px;color:#fff;display:inline-grid;place-items:center;font-size:12px;font-weight:800}
.thumb{width:56px;height:40px;border-radius:8px;background:linear-gradient(135deg,#C9D6EA,#8EA4C8);display:grid;place-items:center;color:#fff}
.thumb svg{width:18px;height:18px}
.drawer{position:absolute;top:0;right:0;bottom:0;width:440px;background:var(--surface);box-shadow:-10px 0 30px rgba(28,36,64,.12);padding:24px;z-index:5}
.drawer h2{font-family:var(--font-display);font-size:22px;font-weight:700;display:flex;justify-content:space-between;align-items:center}
.drawer h2 span{width:40px;height:40px;border-radius:12px;background:var(--surface-2);display:grid;place-items:center;font-size:20px;color:var(--muted)}
.photo{height:230px;border-radius:16px;margin:16px 0;background:linear-gradient(160deg,#E9EEF7,#BFCBE0);position:relative;overflow:hidden;display:grid;place-items:center;font-size:90px}
.photo small{position:absolute;left:12px;bottom:10px;font-size:12px;background:rgba(0,0,0,.55);color:#fff;border-radius:8px;padding:3px 8px}
.kv{display:grid;grid-template-columns:130px 1fr;gap:10px;font-size:15px;margin-bottom:16px}
.kv span{color:var(--muted)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
/* app crianca web */
.ctop{height:76px;background:var(--surface);border-bottom:1px solid var(--line);display:flex;align-items:center;padding:0 28px;gap:24px}
.ctop .logo{font-size:22px}
.ctop .logo i{width:32px;height:32px}
.ctabs{display:flex;gap:6px;margin:0 auto}
.ctab{display:flex;align-items:center;gap:8px;min-height:48px;padding:0 20px;border-radius:14px;font-weight:700;font-size:16px;color:var(--muted)}
.ctab svg{width:22px;height:22px}
.ctab.on{background:color-mix(in srgb,var(--primary) 12%,transparent);color:var(--primary)}
.cwho{display:flex;align-items:center;gap:12px}
.cwho .ava{width:44px;height:44px}
.cbody{position:absolute;top:116px;left:0;right:0;bottom:0;display:flex;gap:24px;padding:24px 28px}
.mapcard{width:840px;height:100%;border-radius:24px;overflow:hidden;position:relative;background:#AED394;box-shadow:var(--shadow)}
.mapwrap{position:absolute;left:10px;top:-14px;width:820px;height:760px}
.mapwrap>svg{position:absolute;inset:0;width:820px;height:760px}
.mapcard .tools{position:absolute;left:16px;top:16px;display:flex;gap:8px;z-index:8}
.mapcard .tools span{height:44px;min-width:44px;padding:0 12px;border-radius:12px;background:var(--surface);display:flex;align-items:center;gap:8px;box-shadow:var(--shadow);font-weight:700;font-size:14px}
.mapcard .tools svg{width:20px;height:20px}
.side-list{flex:1;overflow:hidden}
.side-list .period{margin-top:0}
.focusweb{position:absolute;top:40px;left:0;right:0;bottom:0;background:#1A2140;color:#EEF2FF;text-align:center;padding-top:60px;--surface:#242D50;--muted:#AAB4D6;--primary:#8FB3FF;--on-primary:#13193A;--ink:#EEF2FF}
.focusweb .lbl{display:inline-flex;align-items:center;gap:8px;font-size:15px;color:var(--muted);background:var(--surface);border-radius:999px;padding:8px 14px}
.focusweb .lbl svg{width:18px;height:18px}
.focusweb h2{font-family:var(--font-display);font-size:40px;font-weight:700;margin-top:26px}
.focusweb .subj{font-size:19px;color:var(--muted);margin-top:6px}
.focusweb .ring{width:340px;height:340px;margin:36px auto 0;position:relative}
.focusweb .ring svg{width:340px;height:340px}
.focusweb .ring .c{position:absolute;inset:0;display:grid;place-content:center}
.focusweb .ring b{font-family:var(--font-display);font-size:84px;line-height:1}
.focusweb .ring span{font-size:18px;color:var(--muted)}
.focusweb .acts{display:flex;justify-content:center;gap:14px;margin-top:40px}
.focusweb .acts .btn{width:auto;padding:0 28px}
.focusweb .help{background:#33405F;color:#FFE3A3}
.prev-phone{width:300px;height:600px;border-radius:36px;overflow:hidden;position:relative;box-shadow:0 20px 40px rgba(28,36,64,.2);flex:none}
.prev-phone>.screen{transform:scale(.769);transform-origin:0 0;box-shadow:none}
"""

def browser(url): return f'<div class="browser"><i></i><i></i><i></i><div class="url">{url}</div></div>'

def sidebar(active):
    items=[("sem","home","Semana",""),("apr","inbox","Aprovar","3"),("rot","cal","Rotina",""),("fam","users","Família","")]
    nav="".join(f'<div class="nav{" on" if k==active else ""}">{ix(i)}{l}{f"<span class=n>{n}</span>" if n else ""}</div>' for k,i,l,n in items)
    return f'''<aside class="side"><div class="logo"><i>{ic("compass",2.4)}</i>Rumo</div>{nav}
<div class="me"><i>A</i><div><b>Ana Souza</b><span>Família Souza</span></div></div></aside>'''

def web(url, inner): return f'<div class="web">{browser(url)}<div class="app">{inner}</div></div>'

def kidpanel(k, name, sub, color, f, w, p, wk, skills):
    cols="".join(PZ.week_col(*a) for a in wk)
    sk="".join(f'<div>{n}<span>Nível {l}</span><div class="bar"><i style="width:{v}%"></i></div></div>' for n,l,v in skills)
    return f'''<div class="panel"><div class="kidhead"><i style="background:{color}">{k}</i><div><b>{name}</b><span>{sub}</span></div></div>
<div class="minis"><div class="mini"><b>{f}</b><span><i style="background:var(--success)"></i>Feitas</span></div><div class="mini"><b>{w}</b><span><i style="background:#F59E0B"></i>A confirmar</span></div><div class="mini"><b>{p}</b><span><i style="background:var(--line)"></i>Pendentes</span></div></div>
<div class="wcols" style="height:120px">{cols}</div><div class="skills">{sk}</div></div>'''

def w_painel():
    bia = kidpanel("B","Bia","9 anos · 5º ano B","#3456D9",16,3,21,[("S",6,0,0),("T",7,0,0),("Q",3,3,1,True),("Q",0,6,0),("S",0,7,0),("S",0,3,0),("D",0,2,0)],
                   [("Autocuidado",3,80),("Organização",2,45),("Estudos",4,30),("Colaboração",2,60)])
    theo = kidpanel("T","Theo","14 anos · 9º ano A","#12805F",14,1,17,[("S",5,0,0),("T",6,0,0),("Q",4,1,0,True),("Q",0,5,0),("S",0,5,0),("S",0,2,0),("D",0,2,0)],
                   [("Autocuidado",4,20),("Organização",3,70),("Estudos",3,55),("Colaboração",3,35)])
    who = PZ.who
    right = f'''<div class="grid" style="align-content:start">
<div class="alert" style="margin:0"><div class="ai">🙋</div><div class="tx"><b>Bia pediu ajuda</b>Escovar os dentes · etapa 2 · há 4 min</div><div class="go">Ver</div></div>
<div class="panel"><h3>Para aprovar<a>Ver todas (3)</a></h3>
<div class="row" style="box-shadow:none;background:var(--surface-2)"><div class="ic">📚{who("B")}</div><div class="tx"><b>Lição de casa</b><span>16:40 · com foto</span></div><div class="ok-btn">{ic("check",3)}Aprovar</div></div>
<div class="row" style="box-shadow:none;background:var(--surface-2)"><div class="ic">🧹{who("T")}</div><div class="tx"><b>Varrer a varanda</b><span>14:30 · com foto</span></div><div class="ok-btn">{ic("check",3)}Aprovar</div></div></div>
<div class="panel"><h3>Agenda escolar<a>Abrir</a></h3>
<div class="row" style="box-shadow:none;background:var(--surface-2)"><div class="ic">🔬{who("B")}</div><div class="tx"><b>Trabalho de ciências</b><span>Entrega amanhã</span></div><span class="tag purple">Entrega</span></div>
<div class="row" style="box-shadow:none;background:var(--surface-2)"><div class="ic">🚌{who("T")}</div><div class="tx"><b>Excursão ao museu</b><span>Autorização até quinta</span></div><span class="tag amber">Ação</span></div></div></div>'''
    main = f'''<main class="main"><div class="mtop"><h1>Semana<small>30 nov a 6 dez · hoje é quarta</small></h1><div class="sp"></div><div class="wbtn ghost">{ix("bell")}Alertas</div><div class="wbtn">{ix("plus",2.6)}Nova tarefa</div></div>
<div class="grid" style="grid-template-columns:1fr 1fr 400px">{bia}{theo}{right}</div></main>'''
    return web("rumo.app/familia/semana", sidebar("sem") + main)

def w_aprovar():
    rows=[("📚","B","#3456D9","Lição de casa","Sala","Hoje 16:40",True,20,True),
          ("🧼","B","#3456D9","Lavar as mãos","Banheiro","Hoje 15:05",False,5,True),
          ("🧹","T","#12805F","Varrer a varanda","Lá fora","Hoje 14:30",True,15,False),
          ("🎬","B","#3456D9","Troca: filme de sexta","Loja","Hoje 14:02",False,50,False)]
    tr=""
    for e,k,c,t,l,h,ph,p,sel in rows:
        cb=f'<span class="cb{" on" if sel else ""}">{ic("check",3) if sel else ""}</span>'
        tr+=f'''<tr class="{"sel" if sel else ""}"><td>{cb}</td><td><div class="tcell"><div class="e">{e}</div><div><b>{t}</b><span>{l}</span></div></div></td>
<td><span class="kb" style="background:{c}">{k}</span></td><td>{h}</td><td>{f'<div class="thumb">{ix("camera")}</div>' if ph else '<span style="color:var(--muted)">—</span>'}</td><td><b>★ {p}</b></td>
<td><div class="ok-btn" style="display:inline-flex;width:44px;justify-content:center;padding:0" title="Aprovar">{ic("check",3)}</div></td></tr>'''
    drawer=f'''<div class="drawer"><h2>Lição de casa<span>×</span></h2>
<div class="photo">📓<small>Foto enviada pela Bia · 16:40</small></div>
<div class="kv"><span>Filho</span><b>Bia</b><span>Categoria</span><b>Estudos</b><span>Etapas</span><b>2 de 2 concluídas</b><span>Tempo</span><b>24 min (modo foco)</b><span>Pontos</span><b>★ 20</b></div>
<div class="two"><div class="btn" style="background:var(--success)">{ic("check",3)}Aprovar</div><div class="btn ghost">Conversar sobre</div></div>
<p style="font-size:13px;color:var(--muted);margin-top:12px;line-height:1.45">"Conversar sobre" avisa a Bia que você quer ver a tarefa com ela. Os pontos não são tirados.</p></div>'''
    main=f'''<main class="main"><div class="mtop"><h1>Aprovar<small>Tarefas e pedidos enviados pelos filhos</small></h1></div>
<div style="margin-bottom:6px">{PZ.kids("all",True)}</div>
<div class="panel" style="width:700px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;background:var(--ink);color:var(--bg);border-radius:14px;padding:8px 8px 8px 16px"><b style="flex:1">2 selecionadas · ★ 25</b><div class="wbtn green">{ic("check",3)}Aprovar selecionadas</div></div>
<table class="t"><tr><th></th><th>Tarefa</th><th>Filho</th><th>Enviada</th><th>Foto</th><th>Pontos</th><th>Aprovar</th></tr>{tr}</table></div>{drawer}</main>'''
    return web("rumo.app/familia/aprovar", sidebar("apr") + main)

def w_rotina():
    rows=[("🪥","Escovar os dentes","Banheiro","Todo dia · manhã e noite","Responsável",10),("📚","Lição de casa","Sala","Seg a sex · 16:00","Com foto",20),
          ("📖","Leitura","Sala","Seg, qua, sex · tarde","Responsável",15),("🛏️","Arrumar a cama","Quarto","Todo dia · manhã","Automática",5),
          ("🍽️","Lavar a louça do lanche","Cozinha","Seg a sex · tarde","Responsável",10),("🪴","Regar as plantas","Lá fora","Ter e qui · 17:00","Automática",5)]
    tr="".join(f'<tr class="{"sel" if i==1 else ""}"><td><div class="tcell"><div class="e">{e}</div><div><b>{t}</b><span>{l}</span></div></div></td><td>{r}</td><td><b>★ {p}</b></td></tr>' for i,(e,t,l,r,c,p) in enumerate(rows))
    days="".join(f'<span class="{"on" if i<5 else ""}">{d}</span>' for i,d in enumerate("STQQSSD"))
    drawer=f'''<div class="drawer" style="width:500px;overflow:hidden"><h2>Editar tarefa<span>×</span></h2>
<div style="margin-top:16px"><div class="two"><div class="field"><label>Título</label><div class="input focus">Lição de casa</div></div>
<div class="field"><label>Para quem</label><div class="opts"><span class="opt on">Bia</span><span class="opt">Theo</span></div></div></div>
<div class="two"><div class="field"><label>Categoria</label><div class="input">Estudos<span style="margin-left:auto">{ix("chev")}</span></div></div>
<div class="field"><label>Local no mapa</label><div class="input">Sala<span style="margin-left:auto">{ix("chev")}</span></div></div></div>
<div class="field"><label>Repetir</label><div class="days">{days}</div></div>
<div class="two"><div class="field"><label>Horário</label><div class="input">16:00</div></div><div class="field"><label>Pontos</label><div class="stepper"><span>−</span><b>★ 20</b><span>+</span></div></div></div>
<div class="field"><label>Como confirmar</label><div class="opts"><span class="opt">Automática</span><span class="opt">Responsável confirma</span><span class="opt on">Com foto</span></div></div>
<div class="field"><label>Etapas <em>opcional</em></label><div class="steplist"><div class="st-row"><em>1</em>Separar o material{ix("drag")}</div><div class="st-row"><em>2</em>Fazer os exercícios{ix("drag")}</div></div></div>
<div class="two" style="margin-top:6px"><div class="btn">Salvar</div><div class="btn ghost">Excluir tarefa</div></div></div></div>'''
    main=f'''<main class="main"><div class="mtop"><h1>Rotina</h1><div class="subseg" style="margin:0 0 0 20px;width:380px"><span class="on">Tarefas</span><span>Escola</span><span>Recompensas</span></div><div class="sp"></div></div>
<div style="margin-bottom:14px">{PZ.kids("B")}</div>
<div class="panel" style="width:620px"><table class="t"><tr><th>Tarefa</th><th>Quando</th><th>Pontos</th></tr>{tr}</table></div>{drawer}</main>'''
    return web("rumo.app/familia/rotina", sidebar("rot") + main)

def w_prefs():
    # previa do app da crianca ao lado das preferencias
    prev = K.scr_lista().replace('<div class="screen">','<div class="screen" style="--font-body:Lexend,sans-serif;--font-display:Lexend,sans-serif">',1)
    form = PZ.s_prefs()
    inner = form[form.index('<div class="pbody full"'):form.rindex('<div class="home">')]
    inner = inner.replace('class="pbody full" style="top:104px"','style="width:560px"')
    inner = inner.replace('<span class="opt on">Padrão</span><span class="opt" style="font-family:Lexend,sans-serif">Leitura facilitada</span>','<span class="opt">Padrão</span><span class="opt on" style="font-family:Lexend,sans-serif">Leitura facilitada</span>')
    main=f'''<main class="main"><div class="mtop"><h1>Preferências da Bia<small>Família › Bia · as mudanças valem no app dela em qualquer aparelho</small></h1></div>
<div style="display:flex;gap:40px;align-items:flex-start"><div class="panel">{inner}</div>
<div><div style="font-size:14px;font-weight:700;color:var(--muted);margin-bottom:10px">Prévia no app da Bia</div><div class="prev-phone">{prev}</div></div></div></main>'''
    return web("rumo.app/familia/bia/preferencias", sidebar("fam") + main)

def big_map():
    old = (K.A,K.B,K.H,K.OX,K.OY)
    K.A,K.B,K.H,K.OX,K.OY = 30.0,17.3,30.0,410.0,215.0
    svg = K.house_svg("classico").replace('viewBox="0 0 390 596"','viewBox="0 0 820 760"').replace('width="390" height="596"','width="820" height="760"').replace('<rect width="820" height="760" fill="url(#vig)"/>','').replace('fill="#9FC88A"','fill="#AED394"')
    pins = "".join(K.mk(*p) for p in K.PINS)
    K.A,K.B,K.H,K.OX,K.OY = old
    return svg, pins

def w_crianca():
    svg,pins = big_map()
    lista = K.scr_lista()
    seg = lista[lista.index('<div class="scroll">')+len('<div class="scroll">'):lista.index('</div><nav class="tabbar"')]
    main=f'''<div class="ctop"><div class="logo"><i>{ic("compass",2.4)}</i>Rumo</div>
<div class="ctabs"><div class="ctab on">{ic("map")}Meu dia</div><div class="ctab">{ic("star")}Progresso</div><div class="ctab">{ic("gift")}Loja</div></div>
<div class="cwho"><div class="pts">{ic("starf",0)}240</div><div class="ava">B</div></div></div>
<div class="cbody" style="top:76px"><div class="mapcard"><div class="mapwrap">{svg}{pins}</div>
<div class="tools"><span>{ic("brush",2)}Tema</span><span>+</span><span>−</span></div></div>
<div class="side-list">{seg}</div></div>'''
    return f'<div class="web">{browser("rumo.app/bia")}<div class="app" style="display:block">{main}</div></div>'

def w_foco():
    return f'''<div class="web">{browser("rumo.app/bia/foco")}<div class="focusweb"><div class="lbl">{ic("belloff")}Notificações do Rumo pausadas</div>
<h2>Lição de casa</h2><div class="subj">Matemática · página 34</div>
<div class="ring">{K.ring_svg(340,0.72,"#8FB3FF","#33405F",22)}<div class="c"><b>18</b><span>minutos restantes</span></div></div>
<div class="acts"><div class="btn">{ic("check",2.8)}Concluir</div><div class="btn help">{ic("help")}Preciso de ajuda</div><div class="btn soft" style="border-color:#33405F;color:var(--muted)">Sair do foco</div></div></div></div>'''

def wf(title, desc, inner): return f'<div class="wframe"><div class="cap"><b>{title}</b>{desc}</div>{inner}</div>'
def sec(title, desc, frames): return f'<section class="section"><h2>{title}</h2><p>{desc}</p><div class="row" style="gap:64px">{"".join(frames)}</div></section>'

html = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rumo · Protótipo Web v1</title>{K.FONTS}<style>{K.CSS}{PZ.CSS}{CSS}</style></head><body>
<header class="doc-head"><h1>Rumo: versão Web (v1)</h1>
<p>Protótipo estático para desktop (1440 × 900). Mesmo design system, mesma nomenclatura e mesmos fluxos do mobile (UX-06): as abas do celular viram menu lateral nos responsáveis e abas no topo para o aluno. A tela maior permite ver mais coisas lado a lado.</p></header>
{sec("1. Área dos responsáveis", "Na web, o painel mostra os filhos lado a lado, a fila de aprovação vira tabela com detalhe e foto ao lado, e a edição de tarefas abre em painel lateral sem sair da lista.", [
  wf("Semana", "RN-20 · RN-16 · RN-21 · RN-26 · RN-33", w_painel()),
  wf("Aprovar", "RN-21 · aprovação em lote · detalhe com foto (RN-28)", w_aprovar()),
  wf("Rotina", "RN-22 · lista + edição lateral", w_rotina()),
  wf("Preferências do filho", "RN-40 a RN-44 · prévia ao vivo do app da criança", w_prefs()),
])}
{sec("2. Área do aluno", "Na tela grande, o Mapa e a Lista aparecem juntos. O Modo foco ocupa a tela inteira.", [
  wf("Meu dia", "RN-10 · RN-10b · RN-10d · RN-45", w_crianca()),
  wf("Modo foco", "RN-13", w_foco()),
])}
</body></html>'''
OUT.write_text(html, encoding="utf-8")
print("ok", OUT)
