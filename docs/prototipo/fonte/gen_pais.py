# Telas dos responsaveis - Rumo v1 (reaproveita o design system do app do aluno)
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import gen2 as K   # CSS, icones e helpers

OUT = pathlib.Path(__file__).parent.parent / "responsaveis-mobile.html"
ic, status, home, frame, section = K.ic, K.status, K.home, K.frame, K.section

EXTRA_ICONS = {
    "wifi": '<path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><path d="M3 3l18 18"/>',
    "home": '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
    "inbox": '<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/>',
    "cal": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    "users": '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 5.5 5.8"/>',
    "plus": '<path d="M12 5v14M5 12h14"/>',
    "chev": '<path d="M9 5l7 7-7 7"/>',
    "bell": '<path d="M6 9a6 6 0 0 1 12 0v4l2 3H4l2-3z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
    "camera": '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    "repeat": '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    "lock": '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    "eye": '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    "school": '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    "history": '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 8v4l3 2"/>',
    "drag": '<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>',
    "access": '<circle cx="12" cy="4.5" r="2"/><path d="M4 8l8 2 8-2M12 10v5l-3 6M12 15l3 6"/>',
}
def ix(name, sw=2.2):
    if name in EXTRA_ICONS:
        return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{EXTRA_ICONS[name]}</svg>'
    return ic(name, sw)

CSS = r"""
.toast{position:absolute;left:16px;right:16px;bottom:100px;z-index:30;display:flex;align-items:center;gap:12px;background:var(--ink);color:var(--bg);border-radius:16px;padding:12px 12px 12px 14px;box-shadow:0 12px 28px rgba(20,24,50,.3)}
.toast .ti{width:32px;height:32px;border-radius:10px;background:var(--success);display:grid;place-items:center;color:#fff;flex:none}
.toast .ti svg{width:20px;height:20px}
.toast .tt{flex:1;font-size:15px;line-height:1.3}
.toast .tt b{display:block}
.toast .tt span{opacity:.8;font-size:13px}
.toast .undo{font-weight:800;color:#9FB4FF;font-size:15px;padding:0 6px;min-height:44px;display:flex;align-items:center}
.empty{text-align:center;padding:60px 20px 0}
.empty .em{width:110px;height:110px;border-radius:32px;margin:0 auto;display:grid;place-items:center;font-size:54px;background:color-mix(in srgb,var(--success) 14%,var(--surface))}
.empty h3{font-family:var(--font-display);font-size:22px;font-weight:700;margin-top:20px}
.empty p{font-size:15px;color:var(--muted);margin-top:6px;line-height:1.45}
.banner{display:flex;gap:10px;align-items:center;background:#FDE8EC;color:#8A1C33;border-radius:14px;padding:10px 12px;font-size:14px;line-height:1.35;margin-bottom:10px}
.banner svg{width:22px;height:22px;flex:none}
.banner b{display:block}
.prog{display:flex;gap:6px;padding:0 20px;margin-top:2px}
.prog i{flex:1;height:5px;border-radius:3px;background:var(--line)}
.prog i.on{background:var(--primary)}
.check{display:flex;align-items:center;gap:12px;background:var(--surface);border-radius:16px;padding:12px;box-shadow:var(--shadow);margin-bottom:8px;min-height:64px}
.check .c{width:30px;height:30px;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;flex:none}
.check.ok .c{background:var(--success);border-color:var(--success);color:#fff}
.check .c svg{width:18px;height:18px}
.check .tx{flex:1;line-height:1.3}
.check .tx b{display:block;font-size:16px}
.check.ok .tx b{text-decoration:line-through;color:var(--muted)}
.check .tx span{font-size:13px;color:var(--muted)}
.colors{display:flex;gap:10px}
.colors i{width:40px;height:40px;border-radius:12px;display:block}
.colors i.on{outline:3px solid var(--ink);outline-offset:2px}
.invite-hero{text-align:center;padding:30px 24px 0}
.invite-hero .avs{display:flex;justify-content:center;margin-bottom:18px}
.invite-hero .avs i{width:64px;height:64px;border-radius:20px;display:grid;place-items:center;color:#fff;font-style:normal;font-family:var(--font-display);font-weight:700;font-size:26px;border:4px solid var(--bg);margin:0 -6px}
.invite-hero h2{font-family:var(--font-display);font-size:24px;font-weight:700;line-height:1.25}
.invite-hero p{font-size:16px;color:var(--muted);margin-top:8px;line-height:1.45}

.ptabbar{position:absolute;left:0;right:0;bottom:0;height:88px;background:var(--tab-bg);display:flex;justify-content:space-around;padding:8px 8px 22px;box-shadow:0 -4px 16px rgba(28,36,64,.08);z-index:20}
.ptab{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;font-weight:700;color:var(--muted);position:relative}
.ptab svg{width:24px;height:24px}
.ptab .pill{padding:4px 16px;border-radius:999px;position:relative}
.ptab.on{color:var(--primary)}
.ptab.on .pill{background:color-mix(in srgb,var(--primary) 15%,transparent)}
.ptab .dot{position:absolute;top:-2px;right:6px;min-width:20px;height:20px;border-radius:10px;background:#D92D4B;color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center;padding:0 5px;border:2px solid var(--tab-bg)}
.ptop{display:flex;align-items:center;gap:12px;padding:4px 20px 0;height:60px}
.ptop h1{flex:1;font-family:var(--font-display);font-size:24px;font-weight:700;line-height:1.1}
.ptop h1 small{display:block;font-family:var(--font-body);font-size:14px;font-weight:400;color:var(--muted);margin-top:3px}
.pbody{position:absolute;left:0;right:0;top:104px;bottom:88px;overflow:hidden;padding:4px 16px 0}
.pbody.full{bottom:0}
.kids{display:flex;gap:8px;margin-bottom:12px}
.kid{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 6px;border-radius:999px;background:var(--surface);box-shadow:var(--shadow);font-weight:700;font-size:15px}
.kid i{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;color:#fff;font-style:normal;font-family:var(--font-display);font-size:14px}
.kid.on{background:var(--ink);color:var(--bg)}
.kid.all{padding:0 16px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.stat{background:var(--surface);border-radius:18px;padding:12px;box-shadow:var(--shadow)}
.stat b{display:block;font-family:var(--font-display);font-size:26px;font-weight:700;line-height:1}
.stat span{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--muted);margin-top:6px;font-weight:700}
.stat span i{width:10px;height:10px;border-radius:3px;display:block}
.weekbox{background:var(--surface);border-radius:20px;padding:14px;box-shadow:var(--shadow);margin-top:10px}
.weekbox .h{display:flex;justify-content:space-between;font-size:15px;font-weight:700;margin-bottom:10px}
.weekbox .h span{color:var(--muted);font-size:13px}
.wcols{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;align-items:end;height:108px}
.wcol{display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end}
.wcol .stack{width:24px;display:flex;flex-direction:column-reverse;border-radius:6px;overflow:hidden}
.wcol .stack i{display:block}
.wcol span{font-size:12px;font-weight:700;color:var(--muted)}
.wcol.today span{color:var(--primary)}
.wcol.today .stack{outline:2px solid var(--primary);outline-offset:2px}
.alert{display:flex;gap:12px;align-items:center;background:#FFF1D6;border-radius:18px;padding:12px;margin-top:10px;color:#5A3700}
.alert .ai{width:42px;height:42px;border-radius:12px;background:#FFDFA0;display:grid;place-items:center;font-size:22px;flex:none}
.alert .tx{flex:1;font-size:14px;line-height:1.35}
.alert .tx b{display:block;font-size:15px}
.alert .go{font-weight:800;font-size:14px;background:#5A3700;color:#fff;border-radius:12px;padding:0 12px;min-height:40px;display:flex;align-items:center}
.sec{display:flex;justify-content:space-between;align-items:center;margin:16px 2px 8px;font-size:15px;font-weight:700}
.sec a{font-size:14px;color:var(--primary);text-decoration:none}
.row{display:flex;align-items:center;gap:12px;background:var(--surface);border-radius:16px;padding:10px 12px;box-shadow:var(--shadow);min-height:64px;margin-bottom:8px}
.row .ic{width:44px;height:44px;border-radius:12px;background:var(--surface-2);display:grid;place-items:center;font-size:24px;flex:none;position:relative}
.row .ic .who{position:absolute;right:-6px;bottom:-6px;width:22px;height:22px;border-radius:7px;color:#fff;font-size:11px;font-weight:800;display:grid;place-items:center;border:2px solid var(--surface);font-style:normal}
.row .tx{flex:1;line-height:1.3;min-width:0}
.row .tx b{display:block;font-size:15px}
.row .tx span{font-size:13px;color:var(--muted)}
.row .end{color:var(--muted)}
.row .end svg{width:20px;height:20px}
.cb{width:26px;height:26px;border-radius:8px;border:2px solid var(--line);flex:none;display:grid;place-items:center}
.cb.on{background:var(--primary);border-color:var(--primary);color:#fff}
.cb svg{width:16px;height:16px}
.ok-btn{min-height:44px;padding:0 12px;border-radius:12px;background:color-mix(in srgb,var(--success) 14%,var(--surface));color:var(--success);font-weight:800;font-size:14px;display:flex;align-items:center;gap:6px}
.ok-btn svg{width:18px;height:18px}
.proof{width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#C9D6EA,#8EA4C8);display:grid;place-items:center;color:#fff;flex:none}
.proof svg{width:20px;height:20px}
.bulk{position:absolute;left:16px;right:16px;bottom:100px;z-index:10;display:flex;gap:10px;align-items:center;background:var(--ink);color:var(--bg);border-radius:18px;padding:8px 8px 8px 16px;box-shadow:0 10px 24px rgba(20,24,50,.3)}
.bulk span{flex:1;font-weight:700;font-size:15px}
.bulk .btn{width:auto;padding:0 18px;min-height:48px;font-size:16px;background:var(--success);color:#fff}
.fab{position:absolute;right:16px;bottom:104px;z-index:10;height:56px;padding:0 20px;border-radius:18px;background:var(--primary);color:#fff;display:flex;align-items:center;gap:8px;font-weight:800;font-size:16px;box-shadow:0 10px 24px rgba(52,86,217,.35)}
.fab svg{width:22px;height:22px}
.tag{font-size:12px;font-weight:800;padding:3px 9px;border-radius:999px;white-space:nowrap}
.tag.blue{background:color-mix(in srgb,var(--primary) 12%,var(--surface));color:var(--primary)}
.tag.green{background:color-mix(in srgb,var(--success) 14%,var(--surface));color:var(--success)}
.tag.amber{background:#FFF1D6;color:#8A5300}
.tag.purple{background:color-mix(in srgb,var(--school) 14%,var(--surface));color:var(--school)}
.tag.gray{background:var(--surface-2);color:var(--muted)}
.subseg{display:flex;background:var(--surface-2);border-radius:14px;padding:4px;margin-bottom:12px}
.subseg span{flex:1;text-align:center;min-height:40px;display:grid;place-items:center;border-radius:10px;font-weight:700;font-size:14px;color:var(--muted)}
.subseg span.on{background:var(--surface);color:var(--ink);box-shadow:var(--shadow)}
/* formulario */
.field{margin-bottom:14px}
.field>label{display:flex;justify-content:space-between;font-size:14px;font-weight:700;margin-bottom:6px}
.field>label em{font-style:normal;font-weight:400;color:var(--muted)}
.input{min-height:52px;border-radius:14px;background:var(--surface);border:2px solid var(--line);display:flex;align-items:center;padding:0 14px;font-size:16px;gap:10px}
.input.focus{border-color:var(--primary)}
.input .ph{color:var(--muted)}
.input svg{width:20px;height:20px;color:var(--muted)}
.opts{display:flex;flex-wrap:wrap;gap:8px}
.opt{min-height:44px;padding:0 14px;border-radius:12px;background:var(--surface);border:2px solid var(--line);display:flex;align-items:center;gap:6px;font-size:15px;font-weight:700}
.opt.on{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 10%,var(--surface));color:var(--primary)}
.opt.sq{width:48px;padding:0;justify-content:center;font-size:24px}
.days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
.days span{height:44px;border-radius:12px;display:grid;place-items:center;font-weight:800;background:var(--surface);border:2px solid var(--line);font-size:15px}
.days span.on{background:var(--primary);border-color:var(--primary);color:#fff}
.levels{display:grid;gap:8px}
.level{display:flex;gap:12px;align-items:center;background:var(--surface);border:2px solid var(--line);border-radius:14px;padding:10px 12px}
.level.on{border-color:var(--primary)}
.level .rd{width:22px;height:22px;border-radius:50%;border:2px solid var(--line);flex:none}
.level.on .rd{border:7px solid var(--primary)}
.level b{display:block;font-size:15px}
.level span{font-size:13px;color:var(--muted)}
.stepper{display:flex;align-items:center;background:var(--surface);border:2px solid var(--line);border-radius:14px;overflow:hidden}
.stepper span{width:52px;height:48px;display:grid;place-items:center;font-size:22px;font-weight:700;color:var(--primary)}
.stepper b{flex:1;text-align:center;font-family:var(--font-display);font-size:20px}
.sw{display:flex;align-items:center;gap:12px;background:var(--surface);border-radius:14px;padding:10px 12px;margin-bottom:8px;box-shadow:var(--shadow)}
.sw .tx{flex:1;line-height:1.3}
.sw .tx b{display:block;font-size:15px}
.sw .tx span{font-size:13px;color:var(--muted)}
.tg{width:52px;height:32px;border-radius:16px;background:var(--line);position:relative;flex:none}
.tg::after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2)}
.tg.on{background:var(--success)}
.tg.on::after{left:23px}
.steplist .st-row{display:flex;align-items:center;gap:10px;background:var(--surface);border:2px solid var(--line);border-radius:12px;padding:0 10px;min-height:46px;margin-bottom:6px;font-size:15px}
.steplist .st-row em{font-style:normal;width:24px;height:24px;border-radius:50%;background:var(--surface-2);display:grid;place-items:center;font-size:12px;font-weight:800;flex:none}
.steplist .st-row svg{width:18px;height:18px;color:var(--muted);margin-left:auto}
.addline{display:flex;align-items:center;gap:8px;color:var(--primary);font-weight:800;font-size:15px;min-height:44px}
.addline svg{width:20px;height:20px}
.savebar{position:absolute;left:0;right:0;bottom:0;padding:12px 16px 30px;background:linear-gradient(transparent,var(--bg) 30%);z-index:10}
.slider{position:relative;height:44px;display:flex;align-items:center}
.slider .track{position:absolute;left:12px;right:12px;height:6px;border-radius:3px;background:var(--line)}
.slider .fill{position:absolute;left:12px;width:58%;height:6px;border-radius:3px;background:var(--primary)}
.slider .stops{position:absolute;left:0;right:0;display:flex;justify-content:space-between;align-items:center}
.slider .stops i{width:24px;height:24px;border-radius:50%;background:var(--surface);border:3px solid var(--line);display:grid;place-items:center;font-style:normal}
.slider .stops i.done{border-color:var(--primary)}
.slider .stops i.cur{width:30px;height:30px;background:var(--primary);border:4px solid #fff;box-shadow:0 2px 8px rgba(52,86,217,.4)}
.slider-l{display:flex;justify-content:space-between;font-size:12px;color:var(--muted);font-weight:700;padding:0 4px}
.slider-l span:nth-child(1){font-size:13px}.slider-l span:nth-child(2){font-size:15px}.slider-l span:nth-child(3){font-size:17px}.slider-l span:nth-child(4){font-size:19px}
.preview{border-radius:18px;padding:12px;background:var(--surface);box-shadow:var(--shadow);display:flex;gap:12px;align-items:center;margin-bottom:14px}
.preview .pv{width:84px;height:84px;border-radius:14px;flex:none;overflow:hidden;display:grid;place-items:center;font-size:12px;font-weight:700}
.themes{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.th{border-radius:14px;border:2px solid var(--line);overflow:hidden;background:var(--surface)}
.th.on{border-color:var(--primary)}
.th i{display:block;height:58px}
.th b{display:block;font-size:13px;padding:6px 8px}
.notif{background:rgba(255,255,255,.82);backdrop-filter:blur(10px);border-radius:22px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.25);color:#1C2440}
.notif .nh{display:flex;align-items:center;gap:8px;font-size:13px;color:#56607E}
.notif .nh i{width:22px;height:22px;border-radius:6px;background:#3456D9;display:grid;place-items:center;color:#fff}
.notif .nh i svg{width:14px;height:14px}
.notif .nh span{margin-left:auto}
.notif b{display:block;font-size:15px;margin-top:6px}
.notif p{font-size:14px;line-height:1.4;margin-top:2px}
.lock{position:absolute;inset:0;background:linear-gradient(160deg,#2B3A73,#6B4B9A 60%,#B35F8A);padding:60px 14px 0}
.lock .clock{text-align:center;color:#fff;font-family:var(--font-display);font-size:72px;font-weight:600;line-height:1}
.lock .date{text-align:center;color:#fff;font-size:17px;margin:6px 0 40px;opacity:.9}
.plogin{padding:40px 24px 0}
.plogin h2{font-family:var(--font-display);font-size:26px;font-weight:700;margin-top:36px;line-height:1.2}
.plogin p{font-size:16px;color:var(--muted);margin:6px 0 24px;line-height:1.4}
.divider{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:14px;margin:16px 0}
.divider::before,.divider::after{content:"";flex:1;height:1px;background:var(--line)}
.person{display:flex;align-items:center;gap:12px;background:var(--surface);border-radius:16px;padding:10px 12px;box-shadow:var(--shadow);margin-bottom:8px;min-height:64px}
.person .av{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;color:#fff;font-family:var(--font-display);font-weight:700;font-size:18px;flex:none}
.person .tx{flex:1;line-height:1.3}
.person .tx b{display:block;font-size:16px}
.person .tx span{font-size:13px;color:var(--muted)}
.tl{position:relative;padding-left:22px}
.tl::before{content:"";position:absolute;left:7px;top:6px;bottom:6px;width:2px;background:var(--line)}
.tl .ev{position:relative;margin-bottom:12px}
.tl .ev::before{content:"";position:absolute;left:-20px;top:16px;width:12px;height:12px;border-radius:50%;background:var(--surface);border:3px solid var(--primary)}
.tl .day{font-size:13px;font-weight:800;color:var(--muted);margin:0 0 6px -22px;padding-left:22px}
.synced{display:flex;align-items:center;gap:10px;background:color-mix(in srgb,var(--school) 10%,var(--surface));color:var(--school);border-radius:14px;padding:10px 12px;font-size:14px;font-weight:700;margin-bottom:12px}
.synced svg{width:22px;height:22px}
"""

KID = {"B":("Bia","#3456D9"),"T":("Theo","#12805F")}

def ptabbar(active, badge=3):
    tabs=[("sem","home","Semana"),("apr","inbox","Aprovar"),("rot","cal","Rotina"),("fam","users","Família")]
    out='<nav class="ptabbar">'
    for k,i,l in tabs:
        dot = f'<span class="dot">{badge}</span>' if k=="apr" and badge else ""
        out+=f'<div class="ptab{" on" if k==active else ""}"><span class="pill">{ix(i)}{dot}</span>{l}</div>'
    return out+'</nav>'

def kids(sel="B", allopt=False):
    out='<div class="kids">'
    if allopt: out+=f'<div class="kid all{" on" if sel=="all" else ""}">Todos</div>'
    for k,(n,c) in KID.items():
        out+=f'<div class="kid{" on" if sel==k else ""}"><i style="background:{c}">{k}</i>{n}</div>'
    return out+'</div>'

def who(k): return f'<i class="who" style="background:{KID[k][1]}">{k}</i>'

def ptop(title, sub="", right=""):
    s = f"<small>{sub}</small>" if sub else ""
    return f'<div class="ptop"><h1>{title}{s}</h1>{right}</div>'

def screen(inner, cls=""): return f'<div class="screen {cls}">{status()}{inner}{home()}</div>'

# ---------------- telas ----------------
def s_login():
    return screen(f'''<div class="plogin"><div class="logo"><i>{ic("compass",2.4)}</i>Rumo</div>
<h2>Área dos responsáveis</h2><p>Entre para acompanhar a semana, aprovar tarefas e ajustar a rotina.</p>
<div class="field"><label>E-mail</label><div class="input">{ix("mail")}<span>ana.souza@email.com</span></div></div>
<div class="field"><label>Senha</label><div class="input focus">{ix("lock")}<span>••••••••</span><span style="margin-left:auto">{ix("eye")}</span></div></div>
<div style="text-align:right;font-size:14px;font-weight:700;color:var(--primary);margin:-4px 0 18px">Esqueci a senha</div>
<div class="btn">Entrar</div>
<div class="divider">ou</div>
<div class="btn soft">Entrar com biometria</div></div>
<div class="actions"><div style="text-align:center;font-size:15px;color:var(--muted)">Primeira vez? <b style="color:var(--primary)">Criar conta da família</b></div></div>''')

def week_col(day, f, p, w, today=False):
    tot = 7
    stack = ""
    for v,c in [(f,"var(--success)"),(w,"#F59E0B"),(p,"var(--line)")]:
        if v: stack += f'<i style="height:{v*11}px;background:{c}"></i>'
    return f'<div class="wcol{" today" if today else ""}"><div class="stack">{stack}</div><span>{day}</span></div>'

def s_painel():
    cols = "".join(week_col(*a) for a in [("S",6,0,0),("T",7,0,0),("Q",3,3,1,True),("Q",0,6,0),("S",0,7,0),("S",0,3,0),("D",0,2,0)])
    return screen(ptop("Semana","30 nov a 6 dez", f'<div class="iconbtn">{ix("bell")}</div>') + f'''
<div class="pbody">{kids("B")}
<div class="stats"><div class="stat"><b>16</b><span><i style="background:var(--success)"></i>Feitas</span></div>
<div class="stat"><b>3</b><span><i style="background:#F59E0B"></i>A confirmar</span></div>
<div class="stat"><b>21</b><span><i style="background:var(--line)"></i>Pendentes</span></div></div>
<div class="alert"><div class="ai">🙋</div><div class="tx"><b>Bia pediu ajuda</b>Escovar os dentes · etapa 2 · há 4 min</div><div class="go">Ver</div></div>
<div class="weekbox"><div class="h">Tarefas por dia<span>Hoje: quarta</span></div><div class="wcols">{cols}</div></div>
<div class="sec">Próximos na escola <a>Ver agenda</a></div>
<div class="row"><div class="ic">🔬</div><div class="tx"><b>Trabalho de ciências</b><span>Entrega amanhã · Bia</span></div><span class="tag purple">Entrega</span></div>
<div class="row"><div class="ic">📝</div><div class="tx"><b>Prova de inglês</b><span>Sexta, 4 dez · Bia</span></div><span class="tag purple">Prova</span></div>
</div>{ptabbar("sem")}''')

def s_fila(selected=False):
    items=[("📚","B","Lição de casa","Hoje 16:40 · Sala",20,True),("🧼","B","Lavar as mãos","Hoje 15:05 · Banheiro",5,False),("🧹","T","Varrer a varanda","Hoje 14:30 · Lá fora",15,True)]
    rows=""
    for e,k,t,m,p,photo in items:
        cb = f'<span class="cb{" on" if selected else ""}">{ic("check",3) if selected else ""}</span>'
        pr = ""
        right = "" if selected else f'<div class="ok-btn">{ic("check",3)}Aprovar</div>'
        rows+=f'<div class="row">{cb}<div class="ic">{e}{who(k)}</div><div class="tx"><b>{t}</b><span>{m}</span><div style="display:flex;gap:6px;margin-top:4px"><span class="tag gray">★ {p}</span>{'<span class="tag blue">📷 Foto</span>' if photo else ''}</div></div>{pr}{right}</div>'
    bulk = f'<div class="bulk"><span>3 selecionadas</span><div class="btn">{ic("check",3)}Aprovar todas</div></div>' if selected else ""
    head = '<div class="sec" style="margin-top:4px"><span>3 aguardando</span><a>Cancelar</a></div>' if selected else '<div class="sec" style="margin-top:4px"><span>3 aguardando</span><a>Selecionar</a></div>'
    return screen(ptop("Aprovar","Tarefas enviadas pelos filhos") + f'''
<div class="pbody">{kids("all",True)}{head}{rows}
<div class="sec">Pedidos da loja</div>
<div class="row"><div class="ic">🎬{who("B")}</div><div class="tx"><b>Escolher o filme de sexta</b><span>Troca de ★ 50</span></div>{"" if selected else '<div class="ok-btn">'+ic("check",3)+'Aprovar</div>'}</div>
</div>{bulk}{ptabbar("apr")}''')

def s_rotina():
    items=[("🪥","Escovar os dentes","Todo dia · manhã e noite · Banheiro","★ 10","blue","4 etapas"),
           ("📚","Lição de casa","Seg a sex · 16:00 · Sala","★ 20","amber","Com foto"),
           ("📖","Leitura","Seg, qua, sex · tarde","★ 15","blue","Eu escolho"),
           ("🛏️","Arrumar a cama","Todo dia · manhã · Quarto","★ 5","green","Automática"),
           ("🍽️","Lavar a louça do lanche","Seg a sex · tarde · Cozinha","★ 10","blue","Responsável")]
    rows="".join(f'<div class="row"><div class="ic">{e}</div><div class="tx"><b>{t}</b><span>{m}</span><div style="margin-top:4px;display:flex;gap:6px"><span class="tag gray">{p}</span><span class="tag {c}">{tg}</span></div></div><span class="end">{ix("chev")}</span></div>' for e,t,m,p,c,tg in items)
    return screen(ptop("Rotina") + f'''
<div class="pbody"><div class="subseg"><span class="on">Tarefas</span><span>Escola</span><span>Recompensas</span></div>{kids("B")}{rows}</div>
<div class="fab">{ix("plus",2.6)}Nova tarefa</div>{ptabbar("rot")}''')

def s_form1():
    icons="".join(f'<span class="opt sq{" on" if i==0 else ""}">{e}</span>' for i,e in enumerate(["📚","🪥","🛏️","🍽️","🧺"]))
    return screen(f'''<div class="topbar"><div class="iconbtn">{ic("back")}</div><div class="ttl">Nova tarefa</div></div>
<div class="pbody full" style="top:104px">
<div class="field"><label>Título</label><div class="input focus">Lição de casa</div></div>
<div class="field"><label>Ícone <em>ou foto</em></label><div class="opts">{icons}<span class="opt sq">{ix("camera")}</span></div></div>
<div class="field"><label>Para quem</label><div class="opts"><span class="opt on"><i style="width:22px;height:22px;border-radius:7px;background:#3456D9;color:#fff;display:grid;place-items:center;font-style:normal;font-size:11px">B</i>Bia</span><span class="opt"><i style="width:22px;height:22px;border-radius:7px;background:#12805F;color:#fff;display:grid;place-items:center;font-style:normal;font-size:11px">T</i>Theo</span></div></div>
<div class="field"><label>Categoria <em>alimenta a habilidade</em></label><div class="opts"><span class="opt">Autocuidado</span><span class="opt">Organização</span><span class="opt on">Estudos</span><span class="opt">Casa</span></div></div>
<div class="field"><label>Local no mapa</label><div class="opts"><span class="opt">Quarto</span><span class="opt">Banheiro</span><span class="opt">Cozinha</span><span class="opt on">Sala</span><span class="opt">Lá fora</span></div></div>
<div class="field"><label>Etapas <em>opcional</em></label><div class="steplist">
<div class="st-row"><em>1</em>Separar o material{ix("drag")}</div><div class="st-row"><em>2</em>Fazer os exercícios{ix("drag")}</div>
<div class="addline">{ix("plus")}Adicionar etapa</div></div></div>
</div><div class="savebar"><div class="btn">Continuar</div></div>''')

def s_form2():
    days="".join(f'<span class="{"on" if i<5 else ""}">{d}</span>' for i,d in enumerate("STQQSSD"))
    return screen(f'''<div class="topbar"><div class="iconbtn">{ic("back")}</div><div class="ttl">Nova tarefa</div><span class="tag gray">2 de 2</span></div>
<div class="pbody full" style="top:104px">
<div class="field"><label>Repetir</label><div class="days">{days}</div></div>
<div class="field"><label>Quando</label><div class="subseg" style="margin:0"><span>Manhã</span><span>Tarde</span><span>Noite</span><span class="on">16:00</span></div></div>
<div class="field"><label>Como confirmar</label><div class="levels">
<div class="level"><span class="rd"></span><div><b>Automática</b><span>Conta assim que for marcada como feita</span></div></div>
<div class="level"><span class="rd"></span><div><b>Responsável confirma</b><span>Vai para a fila de aprovação</span></div></div>
<div class="level on"><span class="rd"></span><div><b>Com foto</b><span>Envia uma foto junto para você conferir</span></div></div></div></div>
<div class="field"><label>Pontos</label><div class="stepper"><span>−</span><b>★ 20</b><span>+</span></div></div>
<div class="sw"><div class="tx"><b>Eu escolho</b><span>Deixar escolher a ordem ou 1 entre 3 opções</span></div><span class="tg"></span></div>
</div><div class="savebar"><div class="btn">Salvar tarefa</div></div>''')

def s_escola():
    return screen(ptop("Rotina") + f'''
<div class="pbody"><div class="subseg"><span>Tarefas</span><span class="on">Escola</span><span>Recompensas</span></div>
<div class="synced">{ix("school")}Agenda da FIAP School sincronizada · hoje 7:00</div>
<div class="tl">
<div class="day">Amanhã · quinta, 3 dez</div>
<div class="ev"><div class="row"><div class="ic">🔬{who("B")}</div><div class="tx"><b>Trabalho de ciências</b><span>Entrega · 5º ano B</span></div><span class="tag purple">Entrega</span></div></div>
<div class="day">Sexta, 4 dez</div>
<div class="ev"><div class="row"><div class="ic">📝{who("B")}</div><div class="tx"><b>Prova de inglês</b><span>8:00 · unidades 3 e 4</span></div><span class="tag purple">Prova</span></div></div>
<div class="ev"><div class="row"><div class="ic">🚌{who("T")}</div><div class="tx"><b>Excursão ao museu</b><span>Autorização até quinta</span></div><span class="tag amber">Ação</span></div></div>
<div class="day">Segunda, 7 dez</div>
<div class="ev"><div class="row"><div class="ic">🎭{who("T")}</div><div class="tx"><b>Mostra cultural</b><span>Evento · 19:00</span></div><span class="tag purple">Evento</span></div></div>
</div></div>
<div class="fab">{ix("plus",2.6)}Adicionar</div>{ptabbar("rot")}''')

def s_recompensas():
    items=[("🎬","Escolher o filme de sexta",50,True),("🍕","Pizza em família",80,True),("🎮","1h extra de videogame",120,True),("🌳","Passeio no parque",150,True),("⛺","Acampar na sala",270,False)]
    rows="".join(f'<div class="row"><div class="ic">{e}</div><div class="tx"><b>{t}</b><span>★ {c}</span></div><span class="tg{" on" if a else ""}"></span></div>' for e,t,c,a in items)
    return screen(ptop("Rotina") + f'''
<div class="pbody"><div class="subseg"><span>Tarefas</span><span>Escola</span><span class="on">Recompensas</span></div>
<p style="font-size:14px;color:var(--muted);margin:0 4px 10px;line-height:1.4">Experiências que os filhos podem trocar por pontos. Desligue para esconder da loja.</p>
{rows}</div>
<div class="fab">{ix("plus",2.6)}Nova experiência</div>{ptabbar("rot")}''')

def s_familia():
    return screen(ptop("Família") + f'''
<div class="pbody">
<div class="sec" style="margin-top:4px">Filhos</div>
<div class="person"><div class="av" style="background:#3456D9">B</div><div class="tx"><b>Bia</b><span>9 anos · 5º ano B</span></div><span class="end">{ix("chev")}</span></div>
<div class="person"><div class="av" style="background:#12805F">T</div><div class="tx"><b>Theo</b><span>14 anos · 9º ano A</span></div><span class="end">{ix("chev")}</span></div>
<div class="addline">{ix("plus")}Adicionar filho</div>
<div class="sec">Responsáveis</div>
<div class="person"><div class="av" style="background:#B35F8A">A</div><div class="tx"><b>Ana Souza</b><span>Você</span></div></div>
<div class="person"><div class="av" style="background:#6B4B9A">C</div><div class="tx"><b>Carlos Souza</b><span>Convite enviado · aguardando</span></div><span class="tag amber">Pendente</span></div>
<div class="addline">{ix("plus")}Convidar responsável</div>
<div class="sec">Mais</div>
<div class="row" style="min-height:56px"><div class="ic" style="font-size:20px;color:var(--primary)">{ix("history")}</div><div class="tx"><b>Histórico de aprovações</b></div><span class="end">{ix("chev")}</span></div>
<div class="row" style="min-height:56px"><div class="ic" style="color:var(--primary)">{ix("bell")}</div><div class="tx"><b>Alertas</b></div><span class="end">{ix("chev")}</span></div>
</div>{ptabbar("fam")}''')

def s_convite():
    base = s_familia().replace('<div class="home"></div></div>','')
    sheet = f'''<div class="scrim"></div><div class="sheet"><div class="grab"></div><h3>Convidar responsável</h3>
<div class="sub">A pessoa convidada terá as mesmas permissões que você: aprovar tarefas, editar a rotina e ver todo o histórico.</div>
<div class="field"><label>E-mail</label><div class="input focus">carlos.souza@email.com</div></div>
<div class="field"><label>Relação <em>opcional</em></label><div class="opts"><span class="opt on">Pai</span><span class="opt">Mãe</span><span class="opt">Avó/Avô</span><span class="opt">Outro</span></div></div>
<div class="btn" style="margin-top:6px">Enviar convite</div></div>'''
    return base + sheet + home() + '</div>'

def s_historico():
    ev=[("Hoje",[("A","Ana","aprovou","Lição de casa","Bia · ★ 20","16:52"),("C","Carlos","aprovou","Varrer a varanda","Theo · ★ 15","15:10"),("A","Ana","aprovou a troca","Filme de sexta","Bia · ★ 50","14:02")]),
        ("Ontem",[("C","Carlos","editou","Escovar os dentes","4 etapas","21:30"),("A","Ana","aprovou em lote","6 tarefas","Bia e Theo · ★ 55","20:15")])]
    out=""
    colors={"A":"#B35F8A","C":"#6B4B9A"}
    for d,items in ev:
        out+=f'<div class="sec">{d}</div>'
        for k,n,a,t,m,h in items:
            out+=f'<div class="person"><div class="av" style="background:{colors[k]};width:38px;height:38px;font-size:15px;border-radius:12px">{k}</div><div class="tx"><b style="font-size:15px">{n} {a} “{t}”</b><span>{m}</span></div><span class="tag gray">{h}</span></div>'
    return screen(f'''<div class="topbar"><div class="iconbtn">{ic("back")}</div><div class="ttl">Histórico de aprovações</div></div>
<div class="pbody full" style="top:104px">{out}</div>''')

def s_prefs():
    th = [("Clássico","linear-gradient(135deg,#AED394,#EBD7BC)",True),("Neon","linear-gradient(135deg,#0D0820,#FF3EA5)",False),("Natal","linear-gradient(135deg,#E8F0F6,#B91C3A)",False)]
    ths="".join(f'<div class="th{" on" if o else ""}"><i style="background:{g}"></i><b>{n}</b></div>' for n,g,o in th)
    return screen(f'''<div class="topbar"><div class="iconbtn">{ic("back")}</div><div class="ttl">Preferências da Bia</div></div>
<div class="pbody full" style="top:104px">
<div class="field"><label>Tamanho do texto <em>soma com o ajuste do celular</em></label>
<div class="slider"><div class="track"></div><div class="fill"></div><div class="stops"><i class="done"></i><i class="done"></i><i class="cur"></i><i></i></div></div>
<div class="slider-l"><span>A</span><span>A</span><span>A</span><span>A</span></div></div>
<div class="field"><label>Cores</label><div class="opts"><span class="opt on">Contraste padrão</span><span class="opt">Alto contraste</span><span class="opt on">Claro</span><span class="opt">Escuro</span></div></div>
<div class="field"><label>Fonte</label><div class="opts"><span class="opt on">Padrão</span><span class="opt" style="font-family:Lexend,sans-serif">Leitura facilitada</span></div></div>
<div class="field"><label>Interface</label><div class="opts"><span class="opt">Simples: uma coisa por tela</span><span class="opt on">Padrão</span></div></div>
<div class="sw"><div class="tx"><b>Movimento reduzido</b><span>Tira animações e abre a Lista no lugar do Mapa</span></div><span class="tg"></span></div>
<div class="sw"><div class="tx"><b>Sons</b><span>Efeitos ao concluir etapas</span></div><span class="tg on"></span></div>
</div>''')

def s_alertas():
    return f'''<div class="screen"><div class="lock">
<div class="clock">20:00</div><div class="date">Quarta-feira, 2 de dezembro</div>
<div class="notif"><div class="nh"><i>{ic("compass",2.6)}</i>Rumo<span>agora</span></div>
<b>Resumo do dia</b><p>Bia: 9 de 11 tarefas feitas. Theo: 6 de 8. 3 esperando sua aprovação. Amanhã: entrega de ciências (Bia).</p></div>
<div class="notif" style="margin-top:10px"><div class="nh"><i>{ic("compass",2.6)}</i>Rumo<span>16:58</span></div>
<b>Bia pediu ajuda</b><p>Escovar os dentes · etapa 2</p></div>
</div>{home()}</div>'''

def s_alertas_cfg():
    return screen(f'''<div class="topbar"><div class="iconbtn">{ic("back")}</div><div class="ttl">Alertas</div></div>
<div class="pbody full" style="top:104px">
<p style="font-size:15px;color:var(--muted);margin:0 4px 14px;line-height:1.45">Em vez de um aviso a cada tarefa, você recebe um resumo. Pedidos de ajuda chegam na hora.</p>
<div class="field"><label>Resumo</label><div class="opts"><span class="opt">Manhã 7:00</span><span class="opt on">Noite 20:00</span><span class="opt">Os dois</span></div></div>
<div class="sw"><div class="tx"><b>Pedidos de ajuda</b><span>Sempre na hora</span></div><span class="tg on"></span></div>
<div class="sw"><div class="tx"><b>Tarefas para aprovar</b><span>Incluir no resumo</span></div><span class="tg on"></span></div>
<div class="sw"><div class="tx"><b>Agenda escolar</b><span>Lembrar 1 dia antes de provas e entregas</span></div><span class="tg on"></span></div>
<div class="sw"><div class="tx"><b>Pedidos da loja</b><span>Incluir no resumo</span></div><span class="tg on"></span></div>
</div>''')

# ---------------- primeiro acesso ----------------
def s_criar_conta():
    return screen(f'''<div class="topbar"><div class="iconbtn">{ic("back")}</div><div class="ttl">Criar conta da família</div></div>
<div class="prog"><i class="on"></i><i></i><i></i></div>
<div class="pbody full" style="top:118px">
<p style="font-size:15px;color:var(--muted);margin:4px 2px 16px;line-height:1.45">Você será o primeiro responsável. Depois dá para convidar outra pessoa com as mesmas permissões.</p>
<div class="field"><label>Seu nome</label><div class="input">Ana Souza</div></div>
<div class="field"><label>E-mail</label><div class="input">{ix("mail")}ana.souza@email.com</div></div>
<div class="field"><label>Senha <em>mínimo 8 caracteres</em></label><div class="input focus">{ix("lock")}<span>••••••••••</span></div></div>
<div class="field"><label>Nome da família <em>aparece para os filhos</em></label><div class="input">Família Souza</div></div>
<div class="sw" style="margin-top:4px"><div class="tx"><b>Concordo com os termos de uso</b><span>e com a política de privacidade para dados de crianças</span></div><span class="tg on"></span></div>
</div><div class="savebar"><div class="btn">Criar conta</div></div>''')

def s_add_filho():
    cols="".join(f'<i class="{"on" if i==0 else ""}" style="background:{c}"></i>' for i,c in enumerate(["#3456D9","#12805F","#B35F8A","#E07A1F","#7247D1","#0E7490"]))
    return screen(f'''<div class="topbar"><div class="iconbtn">{ic("back")}</div><div class="ttl">Adicionar filho</div></div>
<div class="prog"><i class="on"></i><i class="on"></i><i></i></div>
<div class="pbody full" style="top:118px">
<div class="field"><label>Nome</label><div class="input focus">Bia</div></div>
<div class="field"><label>Data de nascimento</label><div class="input">{ix("cal")}14/03/2017 <span class="ph" style="margin-left:auto">9 anos</span></div></div>
<div class="field"><label>Escola <em>vincula a agenda escolar</em></label><div class="input">{ix("school")}FIAP School · 5º ano B</div></div>
<div class="field"><label>Cor do perfil</label><div class="colors">{cols}</div></div>
<div class="field"><label>Acessibilidade <em>pode ajustar depois</em></label><div class="opts"><span class="opt">Texto maior</span><span class="opt">Alto contraste</span><span class="opt">Leitura facilitada</span><span class="opt">Modo simples</span><span class="opt">Baixo estímulo</span></div></div>
</div><div class="savebar"><div class="btn">Salvar e continuar</div></div>''')

def s_primeiros_passos():
    items=[(True,"Criar a conta da família","Feito"),(True,"Adicionar a Bia","Feito"),(False,"Criar a primeira tarefa","Sugestões prontas para começar rápido"),(False,"Cadastrar uma recompensa","Ex.: escolher o filme de sexta"),(False,"Convidar outro responsável","Opcional")]
    rows="".join(f'<div class="check{" ok" if ok else ""}"><span class="c">{ic("check",3) if ok else ""}</span><div class="tx"><b>{t}</b><span>{d}</span></div>{"" if ok else "<span class=end>"+ix("chev")+"</span>"}</div>' for ok,t,d in items)
    return screen(f'''<div class="prog" style="margin-top:12px"><i class="on"></i><i class="on"></i><i class="on"></i></div>
<div class="pbody full" style="top:70px">
<h2 style="font-family:var(--font-display);font-size:26px;font-weight:700;line-height:1.2;margin:8px 2px 4px">Primeiros passos</h2>
<p style="font-size:15px;color:var(--muted);margin:0 2px 16px;line-height:1.45">Com isso a Bia já consegue usar o app. Leva uns 5 minutos.</p>
{rows}</div>
<div class="savebar"><div class="btn">Criar a primeira tarefa</div><div style="text-align:center;font-size:15px;font-weight:700;color:var(--muted);margin-top:12px">Fazer depois</div></div>''')

def s_aceitar_convite():
    return screen(f'''<div class="invite-hero"><div class="avs"><i style="background:#B35F8A">A</i><i style="background:#3456D9">B</i><i style="background:#12805F">T</i></div>
<h2>Ana convidou você para a Família Souza</h2><p>Você terá as mesmas permissões que a Ana: acompanhar a Bia e o Theo, aprovar tarefas e editar a rotina.</p></div>
<div style="padding:24px 24px 0">
<div class="field"><label>E-mail</label><div class="input" style="background:var(--surface-2)">{ix("mail")}carlos.souza@email.com</div></div>
<div class="field"><label>Crie sua senha</label><div class="input focus">{ix("lock")}<span class="ph">Mínimo 8 caracteres</span></div></div></div>
<div class="actions"><div class="btn">Entrar na família</div><div class="btn ghost">Recusar convite</div></div>''')

# ---------------- feedback ----------------
def s_fb_aprovado():
    rows=f'<div class="row"><span class="cb"></span><div class="ic">🧼{who("B")}</div><div class="tx"><b>Lavar as mãos</b><span>Hoje 15:05 · Banheiro</span></div><div class="ok-btn">{ic("check",3)}Aprovar</div></div>'
    rows+=f'<div class="row"><span class="cb"></span><div class="ic">🧹{who("T")}</div><div class="tx"><b>Varrer a varanda</b><span>Hoje 14:30 · Lá fora</span></div><div class="ok-btn">{ic("check",3)}Aprovar</div></div>'
    toast=f'<div class="toast"><div class="ti">{ic("check",3)}</div><div class="tt"><b>Lição de casa aprovada</b><span>+20 pontos para a Bia</span></div><div class="undo">Desfazer</div></div>'
    return screen(ptop("Aprovar","Tarefas enviadas pelos filhos") + f'<div class="pbody">{kids("all",True)}<div class="sec" style="margin-top:4px"><span>2 aguardando</span><a>Selecionar</a></div>{rows}</div>{toast}{ptabbar("apr",2)}')

def s_fb_vazio():
    return screen(ptop("Aprovar","Tarefas enviadas pelos filhos") + f'''<div class="pbody">{kids("all",True)}
<div class="empty"><div class="em">✅</div><h3>Tudo em dia</h3><p>Nenhuma tarefa ou pedido esperando sua aprovação. Avisamos no resumo quando chegar algo novo.</p></div></div>{ptabbar("apr",0)}''')

def s_fb_salvo():
    base = s_rotina()
    toast=f'<div class="toast"><div class="ti">{ic("check",3)}</div><div class="tt"><b>Tarefa criada</b><span>Lição de casa aparece para a Bia a partir de amanhã</span></div></div>'
    return base.replace('<div class="fab">', toast + '<div class="fab" style="display:none">',1)

def s_fb_offline():
    base = s_fila()
    banner = f'<div class="banner">{ix("wifi")}<div><b>Sem conexão</b>Suas aprovações ficam salvas e são enviadas quando a internet voltar.</div></div>'
    return base.replace('<div class="pbody">', '<div class="pbody">' + banner, 1)

html = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rumo · Protótipo v1 · área dos responsáveis</title>{K.FONTS}<style>{K.CSS}{CSS}</style></head><body>
<header class="doc-head"><h1>Rumo: área dos responsáveis (v1)</h1>
<p>Protótipo estático, versão mobile (390 × 844), com o mesmo design system do app do aluno. Menu com 4 abas: Semana, Aprovar, Rotina e Família. Cada tela traz os requisitos que atende.</p></header>
{section("0. Primeiro acesso", "O responsável cria a conta da família, cadastra o primeiro filho e segue um checklist curto. O segundo responsável entra por convite.", [
  frame("Criar conta", "RN-03 · RN-08", s_criar_conta()),
  frame("Adicionar filho", "RN-25 · RN-26 escola · RN-40 a RN-44", s_add_filho()),
  frame("Primeiros passos", "RN-08", s_primeiros_passos()),
  frame("Aceitar convite", "RN-04 · RN-05", s_aceitar_convite()),
])}
{section("1. Entrada", "O responsável entra com e-mail e senha (RN-02). É este login que abre a sessão da família no aparelho (RN-07).", [
  frame("Login", "RN-02 · RN-07", s_login()),
])}
{section("2. Semana", "Visão rápida por filho: o que foi feito, o que aguarda confirmação e o que está pendente. Pedidos de ajuda aparecem no topo.", [
  frame("Painel da semana", "RN-20 · RN-16 · RN-26", s_painel()),
])}
{section("3. Aprovar", "Tarefas enviadas pelos filhos e pedidos da loja. Aprovação com 1 toque ou em lote.", [
  frame("Fila de confirmação", "RN-21 · aprovar com 1 toque", s_fila()),
  frame("Aprovação em lote", "RN-21 · selecionar e aprovar todas", s_fila(True)),
])}
{section("4. Rotina", "Cadastro de tarefas, agenda escolar e recompensas, separados por abas internas.", [
  frame("Tarefas", "RN-22 · lista por filho", s_rotina()),
  frame("Nova tarefa (1/2)", "RN-22 · título, ícone, categoria, local, etapas", s_form1()),
  frame("Nova tarefa (2/2)", "RN-22 · recorrência, horário, confirmação, pontos · RN-12", s_form2()),
  frame("Agenda escolar", "RN-26 · provas, entregas e eventos", s_escola()),
  frame("Recompensas", "RN-23 · experiências e custo em pontos", s_recompensas()),
])}
{section("5. Família", "Filhos, responsáveis com as mesmas permissões e histórico de quem aprovou o quê.", [
  frame("Família", "RN-25 · RN-24", s_familia()),
  frame("Convidar responsável", "RN-05 · RN-24 mesmas permissões", s_convite()),
  frame("Histórico de aprovações", "RN-24", s_historico()),
])}
{section("6. Personalização e alertas", "As preferências de acessibilidade são salvas por filho e aplicadas no app dele. O tema do mapa é escolha do próprio filho. Os alertas chegam como resumo.", [
  frame("Preferências do filho", "RN-40 a RN-44 · o tema do mapa fica com o filho (RN-45)", s_prefs()),
  frame("Alertas: notificação", "RN-27 · resumo + ajuda na hora", s_alertas()),
  frame("Alertas: configuração", "RN-27", s_alertas_cfg()),
])}
{section("7. Feedback e estados", "Toda ação tem resposta clara (UX-03): aviso com o resultado e opção de desfazer, estado vazio que orienta e aviso de erro que diz o que acontece.", [
  frame("Aprovação feita", "UX-03 · RN-21 desfazer", s_fb_aprovado()),
  frame("Fila vazia", "UX-03 · estado vazio", s_fb_vazio()),
  frame("Tarefa salva", "UX-03 · RN-22", s_fb_salvo()),
  frame("Sem conexão", "UX-03 · estado de erro", s_fb_offline()),
])}
</body></html>'''

OUT.write_text(html, encoding="utf-8")
print("ok", OUT)
