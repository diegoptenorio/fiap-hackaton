# Prototipo v2 - app da crianca/adolescente - "Rumo"
import pathlib, math

OUT = pathlib.Path(__file__).parent.parent / "aluno-mobile.html"

CSS = r"""
.toast{position:absolute;left:16px;right:16px;bottom:100px;z-index:30;display:flex;align-items:center;gap:12px;background:var(--ink);color:var(--bg);border-radius:16px;padding:12px 14px;box-shadow:0 12px 28px rgba(20,24,50,.3)}
.toast .ti{width:32px;height:32px;border-radius:10px;background:var(--success);display:grid;place-items:center;color:#fff;flex:none}
.toast .ti svg{width:20px;height:20px}
.toast .tt{flex:1;font-size:15px;line-height:1.3}
.toast .tt b{display:block}
.toast .tt span{opacity:.8;font-size:13px}
.confirm-item{display:flex;gap:14px;align-items:center;background:var(--surface-2);border-radius:18px;padding:12px;margin-bottom:14px}
.confirm-item .em{width:64px;height:64px;border-radius:16px;background:var(--surface);display:grid;place-items:center;font-size:34px;flex:none}
.confirm-item b{display:block;font-size:17px}
.confirm-item span{font-size:14px;color:var(--muted)}
.balance{display:flex;justify-content:space-between;font-size:15px;padding:4px 4px;color:var(--muted)}
.balance b{color:var(--ink)}
.empty{text-align:center;padding:40px 20px 0}
.empty .em{width:110px;height:110px;border-radius:32px;margin:0 auto;display:grid;place-items:center;font-size:54px;background:color-mix(in srgb,var(--success) 14%,var(--surface))}
.empty h3{font-family:var(--font-display);font-size:24px;font-weight:700;margin-top:20px}
.empty p{font-size:16px;color:var(--muted);margin-top:6px;line-height:1.45}

:root{--font-body:'Atkinson Hyperlegible',system-ui,sans-serif;--font-display:'Sora','Atkinson Hyperlegible',system-ui,sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#D3D8E2;font-family:var(--font-body);color:#1C2440;padding:56px 64px 96px}
.doc-head{max-width:900px;margin-bottom:48px}
.doc-head h1{font-family:var(--font-display);font-size:40px;line-height:1.1;font-weight:700}
.doc-head p{font-size:17px;line-height:1.55;color:#3A4466;margin-top:10px}
.section{margin-bottom:72px}
.section>h2{font-family:var(--font-display);font-size:26px;font-weight:700}
.section>p{font-size:15px;color:#3A4466;margin:4px 0 24px;max-width:780px;line-height:1.5}
.row{display:flex;flex-wrap:wrap;gap:48px;align-items:flex-start}
.frame-wrap{width:390px}
.cap{font-size:14px;color:#3A4466;margin-bottom:10px;line-height:1.4;min-height:40px}
.cap b{display:block;font-size:16px;color:#1C2440}

.screen{
  --bg:#EEF2F7;--surface:#FFFFFF;--surface-2:#F1F4F9;--ink:#1C2440;--muted:#56607E;
  --primary:#3456D9;--on-primary:#FFFFFF;--accent:#FFB020;--on-accent:#1C2440;
  --success:#12805F;--school:#7247D1;--sched:#0E7490;--line:#DCE2EC;
  --tab-bg:#FFFFFF;--shadow:0 4px 14px rgba(28,36,64,.10);
  width:390px;height:844px;position:relative;overflow:hidden;border-radius:44px;
  background:var(--bg);color:var(--ink);font-family:var(--font-body);
  box-shadow:0 30px 60px rgba(28,36,64,.25);
}
.t-neon{
  --bg:#0D0820;--surface:#1D1442;--surface-2:#271B57;--ink:#F5F1FF;--muted:#BFB2EA;
  --primary:#FF3EA5;--on-primary:#12082A;--accent:#2DE2E6;--on-accent:#0D0820;
  --success:#6EF5A8;--school:#B48CFF;--sched:#5EEAD4;--line:#3A2A74;
  --tab-bg:#140C30;--shadow:0 0 0 1px #3A2A74;
}

.t-neon{--font-display:'Chakra Petch','Atkinson Hyperlegible',system-ui,sans-serif}
.t-neon .ava{border-radius:0;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}
.t-neon .seg span.on,.t-neon .nowcard .go{border-radius:0;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}
.t-neon .nowcard{border-radius:6px;background:rgba(13,8,32,.92)}
.t-neon .nowcard::before,.t-neon .nowcard::after{content:"";position:absolute;width:16px;height:16px;border:2px solid var(--primary)}
.t-neon .nowcard::before{left:-5px;top:-5px;border-right:none;border-bottom:none}
.t-neon .nowcard::after{right:-5px;bottom:-5px;border-left:none;border-top:none}
.t-neon .nowcard .tx b{font-family:var(--font-display);text-shadow:1px 0 rgba(255,62,165,.7),-1px 0 rgba(45,226,230,.7)}
.t-neon .mk.now .lb{font-family:var(--font-display)}
.t-neon .head .who{text-shadow:1px 0 rgba(255,62,165,.6),-1px 0 rgba(45,226,230,.6)}
.t-neon .zoom span{border-radius:4px;background:rgba(13,8,32,.85);color:var(--accent)}
.t-neon .mk .bub{border-radius:8px}
.t-neon .mk.now .bub{border-radius:10px}

.t-natal{
  --bg:#EAF1EE;--primary:#B91C3A;--accent:#E9B949;--success:#17734F;--line:#D3E2DA;--ink:#14302A;--muted:#4A645B;
}
.t-foco{--bg:#1A2140;--surface:#242D50;--ink:#EEF2FF;--muted:#AAB4D6;--primary:#8FB3FF;--on-primary:#13193A}
.t-hc{
  --bg:#000;--surface:#000;--surface-2:#111;--ink:#FFF;--muted:#FFF;--primary:#FFE600;--on-primary:#000;
  --accent:#FFE600;--on-accent:#000;--success:#7DFF9A;--school:#FFF;--line:#FFF;--tab-bg:#000;--shadow:none;
}
.t-dark{
  --bg:#131A2D;--surface:#1E2640;--surface-2:#27304F;--ink:#F1F4FF;--muted:#B9C2E2;--primary:#86A6FF;--on-primary:#0E1430;
  --accent:#FFB020;--success:#5BE0B3;--school:#C3A6FF;--sched:#67E8F9;--line:#34406A;--tab-bg:#181F36;--shadow:none;
  --font-body:'Lexend',system-ui,sans-serif;--font-display:'Lexend',system-ui,sans-serif;
}

.status{height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 28px;font-size:15px;font-weight:700}
.status .sig{display:flex;gap:6px;align-items:center}
.status .sig i{display:block;width:18px;height:10px;border-radius:3px;border:2px solid currentColor}
.status .sig s{display:block;width:16px;height:10px;background:currentColor;clip-path:polygon(0 100%,100% 0,100% 100%)}
.head{display:flex;align-items:center;gap:12px;padding:4px 20px 0;height:56px}
.ava{width:44px;height:44px;border-radius:14px;background:var(--primary);color:var(--on-primary);display:grid;place-items:center;font-family:var(--font-display);font-weight:700;font-size:19px;flex:none}
.head .who{flex:1;font-family:var(--font-display);font-size:20px;font-weight:700;line-height:1.1}
.head .who small{display:flex;align-items:center;gap:6px;font-family:var(--font-body);font-size:14px;font-weight:400;color:var(--muted);margin-top:3px}
.head .who small svg{width:15px;height:15px}
.pts{display:flex;align-items:center;gap:6px;background:var(--surface);border-radius:999px;padding:8px 14px;font-weight:700;font-size:16px;box-shadow:var(--shadow)}
.pts svg{width:18px;height:18px;color:var(--accent)}
.controls{padding:8px 16px 0;height:60px;display:flex;gap:8px;align-items:center}
.controls .seg{flex:1}
.controls .paint{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:var(--muted);flex:none}
.controls .paint svg{width:22px;height:22px}
.seg{display:flex;background:var(--surface);border-radius:14px;padding:4px;box-shadow:var(--shadow)}
.seg span{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;border-radius:10px;font-size:15px;font-weight:700;color:var(--muted)}
.seg span.on{background:var(--primary);color:var(--on-primary)}
.seg svg{width:20px;height:20px}

.tabbar{position:absolute;left:0;right:0;bottom:0;height:88px;background:var(--tab-bg);display:flex;justify-content:space-around;padding:8px 12px 22px;box-shadow:0 -4px 16px rgba(28,36,64,.08);z-index:20}
.t-neon .tabbar{border-top:1px solid var(--line)}
.t-hc .tabbar{border-top:2px solid #fff}
.tab{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:13px;font-weight:700;color:var(--muted)}
.tab svg{width:24px;height:24px}
.tab.on{color:var(--primary)}
.tab .pill{padding:4px 18px;border-radius:999px}
.tab.on .pill{background:color-mix(in srgb,var(--primary) 15%,transparent)}
.t-hc .tab.on .pill{background:#FFE600;color:#000}
.home{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:134px;height:5px;border-radius:3px;background:var(--ink);opacity:.8;z-index:30}

/* mapa isometrico */
.map{position:absolute;left:0;right:0;top:160px;bottom:88px;overflow:hidden}
.map>svg{position:absolute;left:0;top:0;width:390px;height:596px}
.zoom{position:absolute;right:14px;top:14px;z-index:8;display:grid;gap:8px}
.zoom span svg{width:22px;height:22px}
.zoom span.paint{color:var(--primary)}
.thm-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.thm{border-radius:18px;border:3px solid var(--line);overflow:hidden;background:var(--surface)}
.thm.on{border-color:var(--primary)}
.thm .pv{height:150px;overflow:hidden;position:relative}
.thm .pv>div{position:absolute;left:-58px;top:-22px;transform:scale(.55);transform-origin:0 0;width:390px;height:596px}
.thm b{display:flex;align-items:center;justify-content:space-between;font-size:15px;padding:8px 10px}
.thm b svg{width:18px;height:18px;color:var(--primary)}
.zoom span{width:44px;height:44px;border-radius:12px;background:var(--surface);display:grid;place-items:center;box-shadow:var(--shadow);font-size:22px;font-weight:700;color:var(--ink)}
.t-neon .zoom span{border:1px solid var(--line)}
.mk{position:absolute;z-index:5;display:flex;flex-direction:column;align-items:center;width:110px;margin-left:-55px}
.mk .bub{width:46px;height:46px;border-radius:14px;background:var(--surface);display:grid;place-items:center;font-size:24px;border:2px solid var(--surface);box-shadow:0 6px 14px rgba(20,24,50,.28);position:relative}
.mk .tail{width:12px;height:12px;background:var(--surface);transform:rotate(45deg);margin-top:-7px;box-shadow:3px 3px 6px rgba(20,24,50,.18)}
.mk .lb{margin-top:6px;font-size:12px;font-weight:700;background:var(--surface);color:var(--ink);padding:2px 8px;border-radius:8px;white-space:nowrap;box-shadow:var(--shadow)}
.mk .badge{position:absolute;right:-9px;top:-9px;min-width:22px;height:22px;border-radius:11px;display:grid;place-items:center;border:2px solid var(--surface);padding:0 5px;font-size:12px;font-weight:800;color:#fff}
.mk .badge svg{width:12px;height:12px}
.mk.done .badge{background:var(--success)}
.mk.cluster .badge{background:var(--primary);color:var(--on-primary);font-size:13px}
.mk.sched .time{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--sched);color:#fff;font-size:11px;font-weight:800;padding:1px 7px;border-radius:999px;white-space:nowrap}
.mk.sched .bub{border:2px dashed var(--sched);background:color-mix(in srgb,var(--sched) 10%,var(--surface))}
.mk.done{opacity:.85}
.mk.school .bub{background:var(--school);border-color:var(--school)}
.mk.school .tail{background:var(--school)}
.mk.now .bub{width:62px;height:62px;font-size:32px;border-radius:18px;background:var(--accent);border-color:#fff;box-shadow:0 0 0 6px color-mix(in srgb,var(--accent) 40%,transparent),0 10px 20px rgba(20,24,50,.3)}
.mk.now .tail{background:#fff}
.mk.now .lb{background:var(--ink);color:var(--bg);font-size:13px}
.mk.now .halo{position:absolute;left:50%;transform:translate(-50%,0);width:70px;height:34px;border-radius:50%;border:3px solid var(--accent);opacity:.8}
.t-neon .mk .bub{background:#170F38;border-color:#3A2A74}
.t-neon .mk .tail{background:#3A2A74}
.t-neon .mk .lb{background:rgba(13,8,32,.9);border:1px solid var(--line)}
.t-neon .mk.now .bub{background:#0D0820;border-color:var(--accent);box-shadow:0 0 0 4px rgba(45,226,230,.25),0 0 26px var(--accent)}
.t-neon .mk.now .tail{background:var(--accent)}
.t-neon .mk.now .lb{background:var(--accent);color:#0D0820}
.t-neon .mk.school .bub{background:#2A1660;border-color:var(--school)}
.t-neon .mk.sched .bub{background:#0F2A33}

.nowcard{position:absolute;left:12px;right:12px;bottom:12px;z-index:9;background:var(--surface);border-radius:20px;padding:10px 10px 10px 12px;display:flex;align-items:center;gap:12px;box-shadow:0 10px 26px rgba(20,24,50,.22)}
.nowcard .ic{width:52px;height:52px;border-radius:14px;background:color-mix(in srgb,var(--accent) 30%,var(--surface));display:grid;place-items:center;font-size:28px;flex:none}
.nowcard .tx{flex:1;line-height:1.25}
.nowcard .tx small{font-size:13px;font-weight:700;color:var(--muted)}
.nowcard .tx b{display:block;font-size:17px}
.nowcard .go{background:var(--primary);color:var(--on-primary);font-weight:800;border-radius:14px;min-height:48px;padding:0 16px;display:flex;align-items:center;font-size:16px}
.t-neon .nowcard{border:1px solid var(--accent);box-shadow:0 0 20px rgba(45,226,230,.25)}

.scrim{position:absolute;inset:0;background:rgba(12,16,36,.5);z-index:15}
.sheet{position:absolute;left:0;right:0;bottom:0;z-index:25;background:var(--surface);border-radius:28px 28px 0 0;padding:12px 20px 40px;box-shadow:0 -10px 30px rgba(0,0,0,.2)}
.sheet .grab{width:44px;height:5px;border-radius:3px;background:var(--line);margin:0 auto 14px}
.sheet h3{font-family:var(--font-display);font-size:22px;line-height:1.2;font-weight:700}
.sheet .sub{font-size:15px;color:var(--muted);margin:4px 0 16px;line-height:1.4}

/* lista */
.scroll{position:absolute;left:0;right:0;top:160px;bottom:88px;overflow:hidden;padding:2px 16px 0}
.period{display:flex;align-items:center;justify-content:space-between;margin:14px 4px 8px;font-size:15px;font-weight:700}
.period .l{display:flex;align-items:center;gap:8px}
.period .l svg{width:18px;height:18px;color:var(--muted)}
.period .r{font-size:13px;color:var(--muted);font-weight:700}
.period .now-tag{background:var(--accent);color:var(--on-accent);border-radius:999px;padding:2px 10px;font-size:12px}
.hero{background:var(--surface);border-radius:24px;padding:14px;box-shadow:var(--shadow);border:2px solid var(--accent)}
.hero .top{display:flex;gap:14px;align-items:center}
.tile{width:84px;height:84px;border-radius:20px;background:color-mix(in srgb,var(--accent) 28%,var(--surface));display:grid;place-items:center;font-size:44px;flex:none}
.hero h3{font-family:var(--font-display);font-size:22px;line-height:1.2;font-weight:700}
.meta{font-size:15px;color:var(--muted);margin-top:4px;line-height:1.35}
.chip{display:inline-flex;align-items:center;gap:4px;font-size:13px;font-weight:700;padding:3px 10px;border-radius:999px;background:var(--surface-2);color:var(--ink);margin-top:8px}
.chip svg{width:14px;height:14px}
.chip.p{background:color-mix(in srgb,var(--accent) 25%,var(--surface))}
.chip.choice{background:color-mix(in srgb,var(--primary) 12%,var(--surface));color:var(--primary)}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;border-radius:16px;font-weight:800;font-size:17px;background:var(--primary);color:var(--on-primary);width:100%}
.btn svg{width:22px;height:22px}
.btn.ghost{background:var(--surface-2);color:var(--ink)}
.btn.soft{background:transparent;color:var(--ink);border:2px solid var(--line)}
.hero .btn{margin-top:12px}
.card{display:flex;align-items:center;gap:12px;background:var(--surface);border-radius:18px;padding:10px 12px;box-shadow:var(--shadow);min-height:68px;margin-bottom:8px}
.card .ic{width:48px;height:48px;border-radius:14px;background:var(--surface-2);display:grid;place-items:center;font-size:26px;flex:none}
.card .tx{flex:1;line-height:1.25}
.card .tx b{display:block;font-size:16px}
.card .tx span{font-size:14px;color:var(--muted)}
.st{font-size:13px;font-weight:800;padding:4px 10px;border-radius:999px;white-space:nowrap;background:var(--surface-2);color:var(--muted)}
.st.done{background:color-mix(in srgb,var(--success) 15%,var(--surface));color:var(--success)}
.st.time{background:color-mix(in srgb,var(--sched) 14%,var(--surface));color:var(--sched)}
.st.sch{background:color-mix(in srgb,var(--school) 14%,var(--surface));color:var(--school)}
.card.school{border-left:5px solid var(--school)}
.card.sched{border:2px dashed color-mix(in srgb,var(--sched) 50%,transparent)}
.collapsed{display:flex;justify-content:space-between;align-items:center;background:var(--surface-2);border-radius:16px;padding:0 16px;min-height:52px;font-weight:700;margin-bottom:8px;font-size:15px}
.collapsed span:last-child{color:var(--muted);font-size:14px}

/* tarefa */
.topbar{display:flex;align-items:center;gap:10px;padding:6px 16px;height:60px}
.iconbtn{width:48px;height:48px;border-radius:14px;background:var(--surface);display:grid;place-items:center;box-shadow:var(--shadow);flex:none}
.iconbtn svg{width:22px;height:22px}
.topbar .ttl{flex:1;font-family:var(--font-display);font-size:19px;font-weight:700;line-height:1.15}
.steps-dots{display:flex;gap:6px;padding:6px 20px 0}
.steps-dots i{flex:1;height:6px;border-radius:3px;background:var(--line)}
.steps-dots i.ok{background:var(--success)}
.steps-dots i.cur{background:var(--primary)}
.step-card{margin:14px 16px 0;background:var(--surface);border-radius:24px;padding:18px;box-shadow:var(--shadow);text-align:center}
.step-card .n{font-size:14px;font-weight:700;color:var(--muted)}
.step-card .big{font-size:68px;line-height:1;margin:12px 0 10px}
.step-card h3{font-family:var(--font-display);font-size:22px;line-height:1.25;font-weight:700}
.timer{display:flex;align-items:center;gap:16px;margin:12px 16px 0;background:var(--surface);border-radius:22px;padding:12px 16px;box-shadow:var(--shadow)}
.timer svg{width:76px;height:76px;flex:none}
.timer .tt b{font-family:var(--font-display);font-size:28px;line-height:1;display:block}
.timer .tt span{font-size:15px;color:var(--muted)}
.mini-steps{margin:10px 16px 0;display:grid;gap:4px}
.mini-steps div{display:flex;align-items:center;gap:10px;font-size:15px;padding:6px 10px;border-radius:12px}
.mini-steps div.cur{background:color-mix(in srgb,var(--primary) 10%,var(--surface));font-weight:700}
.mini-steps em{font-style:normal;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:800;background:var(--line);flex:none}
.mini-steps .ok em{background:var(--success);color:#fff}
.mini-steps .cur em{background:var(--primary);color:var(--on-primary)}
.actions{position:absolute;left:16px;right:16px;bottom:34px;display:grid;gap:10px}
.actions .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.actions .two .btn{font-size:16px;gap:6px;padding:0 8px}
.help{background:#FFF1D6;color:#7A4A00}
.t-foco .help{background:#33405F;color:#FFE3A3}
.focus-wrap{text-align:center;padding:24px 24px 0}
.focus-wrap .lbl{display:inline-flex;align-items:center;gap:8px;font-size:15px;color:var(--muted);background:var(--surface);border-radius:999px;padding:8px 14px}
.focus-wrap .lbl svg{width:18px;height:18px}
.focus-wrap h2{font-family:var(--font-display);font-size:28px;margin-top:28px;line-height:1.2;font-weight:700}
.focus-wrap .subj{font-size:17px;color:var(--muted);margin-top:4px}
.ring{width:260px;height:260px;margin:28px auto 0;position:relative}
.ring svg{width:260px;height:260px}
.ring .c{position:absolute;inset:0;display:grid;place-content:center}
.ring .c b{font-family:var(--font-display);font-size:60px;line-height:1;font-weight:700}
.ring .c span{font-size:16px;color:var(--muted)}
.done-wrap{text-align:center;padding:40px 24px 0}
.done-wrap .badge{width:120px;height:120px;border-radius:36px;margin:30px auto 0;background:var(--success);color:#fff;display:grid;place-items:center}
.done-wrap .badge svg{width:64px;height:64px}
.done-wrap h2{font-family:var(--font-display);font-size:28px;margin-top:28px;line-height:1.2;font-weight:700}
.done-wrap p{font-size:17px;color:var(--muted);margin-top:8px;line-height:1.45}
.reward{display:flex;gap:10px;margin:24px 16px 0}
.reward>div{flex:1;background:var(--surface);border-radius:20px;padding:14px;box-shadow:var(--shadow)}
.reward b{display:block;font-family:var(--font-display);font-size:20px;font-weight:700}
.reward span{font-size:14px;color:var(--muted)}
.bar{height:8px;border-radius:4px;background:var(--line);margin-top:8px;overflow:hidden}
.bar i{display:block;height:100%;background:var(--success);border-radius:4px}
.title-xl{font-family:var(--font-display);font-size:26px;font-weight:700;padding:8px 20px 0;line-height:1.15}
.pbox{display:flex;gap:10px;margin:14px 16px 0}
.pbox>div{flex:1;background:var(--surface);border-radius:20px;padding:14px;box-shadow:var(--shadow)}
.pbox b{font-family:var(--font-display);font-size:26px;font-weight:700;line-height:1;display:block}
.pbox span{font-size:14px;color:var(--muted)}
.kicker{font-size:15px;font-weight:700;color:var(--muted);margin:16px 4px 8px}
.skill{display:flex;gap:12px;align-items:center;background:var(--surface);border-radius:16px;padding:8px 12px;margin-bottom:6px;box-shadow:var(--shadow)}
.skill .ic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:22px;flex:none;background:var(--surface-2)}
.skill .tx{flex:1}
.skill .tx div{display:flex;justify-content:space-between;font-size:15px;font-weight:700}
.skill .tx small{font-size:13px;color:var(--muted);font-weight:400}
.badges{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.bdg{text-align:center;font-size:12px;font-weight:700;line-height:1.25}
.bdg i{display:grid;place-items:center;width:54px;height:54px;margin:0 auto 6px;border-radius:16px;font-size:28px;font-style:normal;background:color-mix(in srgb,var(--accent) 25%,var(--surface))}
.bdg.lock{color:var(--muted)}
.bdg.lock i{background:var(--surface-2);filter:grayscale(1);opacity:.5}
.week{display:flex;justify-content:space-between;background:var(--surface);border-radius:16px;padding:10px 12px;box-shadow:var(--shadow)}
.week div{text-align:center;font-size:13px;font-weight:700;color:var(--muted)}
.week i{display:block;width:32px;height:32px;border-radius:10px;margin:6px auto 0;background:var(--surface-2)}
.week i.f{background:var(--success)}
.week i.h{background:var(--accent)}
.wallet{margin:12px 16px 0;background:var(--primary);color:var(--on-primary);border-radius:22px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center}
.wallet b{display:block;font-family:var(--font-display);font-size:32px;font-weight:700;line-height:1.1}
.wallet span{font-size:14px;opacity:.9}
.shop{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.item{background:var(--surface);border-radius:20px;padding:12px;box-shadow:var(--shadow)}
.item .em{height:72px;border-radius:14px;display:grid;place-items:center;font-size:38px;background:var(--surface-2)}
.item b{display:block;font-size:15px;margin-top:8px;line-height:1.25;min-height:38px}
.item .cost{font-size:14px;color:var(--muted);margin:4px 0 8px;font-weight:700}
.item .btn{min-height:44px;font-size:15px;border-radius:12px}
.login{padding:44px 24px 0;text-align:center}
.logo{display:inline-flex;align-items:center;gap:10px;font-family:var(--font-display);font-size:30px;font-weight:700;color:var(--ink)}
.logo i{width:40px;height:40px;border-radius:12px;background:var(--primary);display:grid;place-items:center;color:#fff}
.logo i svg{width:24px;height:24px}
.login h2{font-family:var(--font-display);font-size:24px;margin-top:44px;line-height:1.2;font-weight:700}
.login p{font-size:16px;color:var(--muted);margin-top:6px}
.who-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:28px}
.who-card{background:var(--surface);border-radius:24px;padding:20px 10px;box-shadow:var(--shadow)}
.who-card i{display:grid;place-items:center;width:88px;height:88px;margin:0 auto;border-radius:26px;font-family:var(--font-display);font-size:36px;font-weight:700;font-style:normal;color:#fff}
.who-card b{display:block;font-family:var(--font-display);font-size:19px;margin-top:12px}
.pin-dots{display:flex;gap:18px;justify-content:center;margin-top:24px}
.pin-dots i{width:20px;height:20px;border-radius:50%;border:3px solid var(--primary)}
.pin-dots i.f{background:var(--primary)}
.keypad{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:30px 22px 0}
.keypad span{height:68px;border-radius:20px;background:var(--surface);display:grid;place-items:center;font-family:var(--font-display);font-size:26px;font-weight:600;box-shadow:var(--shadow)}
.keypad span.x{background:transparent;box-shadow:none;font-size:15px;font-family:var(--font-body);color:var(--muted);font-weight:700}
.t-hc .hero{border:3px solid #FFE600}
.t-hc .card,.t-hc .hero,.t-hc .pts{border:2px solid #fff}
.t-hc .tile{background:#222}
.fs4 .hero h3{font-size:32px}
.fs4 .meta{font-size:20px}
.fs4 .btn{font-size:24px;min-height:72px}
.fs4 .head .who{font-size:26px}
.fs4 .period{font-size:20px}
.fs4 .tab{font-size:16px}
.next-line{display:flex;align-items:center;gap:12px;border:2px solid var(--ink);border-radius:20px;padding:14px 16px;margin-top:16px;font-weight:700;font-size:20px}
.t-dark .card,.t-dark .hero{line-height:1.5}
.t-dark .chip.p{color:var(--accent);background:color-mix(in srgb,var(--accent) 16%,var(--surface))}
"""

FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Sora:wght@600;700&family=Chakra+Petch:wght@600;700&family=Lexend:wght@400;600;700&display=swap" rel="stylesheet">'

def ic(name, sw=2.2):
    p = {
        "map": '<path d="M3 6.5l6-3 6 3 6-3v14l-6 3-6-3-6 3z"/><path d="M9 3.5v14M15 6.5v14"/>',
        "list": '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1.3"/><circle cx="4" cy="12" r="1.3"/><circle cx="4" cy="18" r="1.3"/>',
        "star": '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/>',
        "starf": '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z" fill="currentColor"/>',
        "gift": '<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18"/><path d="M12 9C10 5 6.5 5 6.5 7.2S10 9 12 9c2 0 5.5 0 5.5-1.8S14 5 12 9z"/>',
        "back": '<path d="M15 5l-7 7 7 7"/>',
        "help": '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.6"/><circle cx="12" cy="17" r=".8" fill="currentColor"/>',
        "focus": '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
        "belloff": '<path d="M6 9a6 6 0 0 1 9.6-4.8M18 9v4l2 3H8"/><path d="M10 19a2 2 0 0 0 4 0"/><path d="M3 3l18 18"/>',
        "check": '<path d="M5 12l5 5 9-10"/>',
        "pause": '<path d="M9 5v14M15 5v14"/>',
        "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
        "sunset": '<path d="M17 18a5 5 0 0 0-10 0"/><path d="M12 9V3M4.2 10.2l1.4 1.4M2 18h2M20 18h2M18.4 11.6l1.4-1.4M22 22H2"/>',
        "moon": '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
        "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        "compass": '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
        "brush": '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.3" fill="currentColor" stroke="none"/><circle cx="10" cy="7.3" r="1.3" fill="currentColor" stroke="none"/><circle cx="14.6" cy="7.3" r="1.3" fill="currentColor" stroke="none"/>',
    }[name]
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>'

def status(): return '<div class="status"><span>15:20</span><span class="sig"><s></s><i></i></span></div>'
def home(): return '<div class="home"></div>'

def tabbar(active):
    out = '<nav class="tabbar" aria-label="Menu principal">'
    for k,i,l in [("dia","map","Meu dia"),("prog","star","Progresso"),("loja","gift","Loja")]:
        out += f'<div class="tab{" on" if k==active else ""}"><span class="pill">{ic(i)}</span>{l}</div>'
    return out + '</nav>'

def header(name="Bia", ini="B", period="Tarde", pico="sunset", pts=240):
    return f'''<div class="head"><div class="ava">{ini}</div><div class="who">{name}<small>Quarta, 2 dez · {ic(pico,2)} {period}</small></div>
<div class="pts">{ic("starf",0)}{pts}</div></div>'''

def controls(view):
    paint = f'<span class="paint" aria-label="Trocar tema do mapa">{ic("brush",2)}</span>' if view=="mapa" else ""
    return f'''<div class="controls"><div class="seg" aria-label="Visualização"><span class="{"on" if view=="mapa" else ""}">{ic("map")}Mapa</span><span class="{"on" if view=="lista" else ""}">{ic("list")}Lista</span></div>{paint}</div>'''

# ================= MAPA ISOMETRICO =================
A, B, H = 24.0, 13.9, 24.0   # meia-largura do tile, meia-altura, altura por unidade z
OX, OY = 195.0, 128.0

def P(x,y,z=0.0):
    return (OX + (x-y)*A, OY + (x+y)*B - z*H)

def pts(*ps): return " ".join(f"{x:.1f},{y:.1f}" for x,y in ps)

def shade(hexc, f):
    hexc = hexc.lstrip("#")
    r,g,b = (int(hexc[i:i+2],16) for i in (0,2,4))
    return "#%02x%02x%02x" % tuple(max(0,min(255,int(c*f))) for c in (r,g,b))

class Scene:
    def __init__(self, th): self.th=th; self.items=[]; self.under=[]; self.back=[]
    def poly(self, ps, fill, stroke=None, sw=1, extra=""):
        st = f' stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"' if stroke else ""
        return f'<polygon points="{pts(*ps)}" fill="{fill}"{st} {extra}/>'
    def boxsvg(self, x0,y0,x1,y1,z0,z1,col, top=None, edge=None, glow=False):
        e = edge or self.th.get("edge")
        sw = self.th.get("edge_w",0.8)
        top = top or col
        g = ' filter="url(#glow)"' if glow else ""
        s  = self.poly([P(x0,y1,z1),P(x1,y1,z1),P(x1,y1,z0),P(x0,y1,z0)], shade(col,.86), e, sw)
        s += self.poly([P(x1,y0,z1),P(x1,y1,z1),P(x1,y1,z0),P(x1,y0,z0)], shade(col,.70), e, sw)
        s += self.poly([P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)], top, self.th.get("top_edge",e), self.th.get("top_edge_w",sw), g)
        return s
    def box(self, x0,y0,x1,y1,z0,z1,col, **kw):
        self.items.append((x1+y1+z0*0.01, self.boxsvg(x0,y0,x1,y1,z0,z1,col,**kw)))
    def flat(self, x0,y0,x1,y1,z,col, op=1):
        self.under.append(self.poly([P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)], col, extra=f'opacity="{op}"'))
    def raw(self, key, s): self.items.append((key, s))
    def render(self):
        return "".join(self.back) + "".join(self.under) + "".join(s for k,s in sorted(self.items, key=lambda t:t[0]))

THEMES = {
 "classico": dict(bg="#9FC88A", slab="#9A7B63", edge="rgba(40,30,20,.18)", grass="#AED394", path="#E7D6B4",
    floor={"q":"#EBD7BC","b":"#D3E6EC","c":"#EEE8DC","s":"#DCC3A2"}, tiles="rgba(255,255,255,.35)",
    wall="#EDE6DC", wall_top="#C9BBA8", iwall="#F4EFE8",
    bed="#4C6FD0", pillow="#FFFFFF", wood="#B98A61", wood2="#8D6445", white="#FAFAFA", metal="#D7DDE5",
    sofa="#2F8F83", rug="#F2C14E", tv="#23272F", screen="#3B4A63", leaf="#3E9B5B", pot="#C06B3E", counter_top="#6E7A8A", water="#9ED3EA"),
 "neon": dict(bg="#0D0820", slab="#1B1240", edge="#3A2A74", top_edge="#2DE2E6", top_edge_w=1.2, grass="#0E1A2E", path="#2A1B55",
    floor={"q":"#1A1242","b":"#131B42","c":"#1C1038","s":"#17123D"}, tiles="rgba(45,226,230,.18)",
    wall="#22164E", wall_top="#FF3EA5", iwall="#271A5A",
    bed="#5B2BD6", pillow="#E8E0FF", wood="#2B1D5C", wood2="#22174A", white="#3A2F70", metal="#2E2766",
    sofa="#B0127A", rug="#FF3EA5", tv="#0A0618", screen="#2DE2E6", leaf="#2DE2E6", pot="#5B2BD6", counter_top="#2DE2E6", water="#2DE2E6"),
 "natal": dict(bg="#E6EEF2", slab="#8C6B55", edge="rgba(40,30,20,.18)", grass="#E8F0F6", path="#D9CBB5",
    floor={"q":"#E9D5BB","b":"#D8E8EC","c":"#EFE7DA","s":"#D8BE9C"}, tiles="rgba(255,255,255,.35)",
    wall="#F1E9DF", wall_top="#FFFFFF", iwall="#F6F0E9",
    bed="#B91C3A", pillow="#FFFFFF", wood="#A9784F", wood2="#7E5638", white="#FAFAFA", metal="#D7DDE5",
    sofa="#1E6B4A", rug="#B91C3A", tv="#23272F", screen="#3B4A63", leaf="#1E6B4A", pot="#B91C3A", counter_top="#6E7A8A", water="#9ED3EA"),
}

def _face_win(x0,x1,y,z0,z1,cols,rnd):
    out=""
    nx=int((x1-x0)/0.55); nz=int((z1-z0-0.6)/0.7)
    for i in range(nx):
        for k in range(nz):
            if rnd.random()<0.55:
                xa=x0+0.15+i*0.55; za=z0+0.5+k*0.7
                c=rnd.choice(cols)
                out+=f'<polygon points="{pts(P(xa,y,za),P(xa+0.3,y,za),P(xa+0.3,y,za+0.35),P(xa,y,za+0.35))}" fill="{c}" opacity="{rnd.uniform(.5,1):.2f}"/>'
    return out
def _face_win_x(y0,y1,x,z0,z1,cols,rnd):
    out=""
    ny=int((y1-y0)/0.55); nz=int((z1-z0-0.6)/0.7)
    for i in range(ny):
        for k in range(nz):
            if rnd.random()<0.5:
                ya=y0+0.15+i*0.55; za=z0+0.5+k*0.7
                c=rnd.choice(cols)
                out+=f'<polygon points="{pts(P(x,ya,za),P(x,ya+0.3,za),P(x,ya+0.3,za+0.35),P(x,ya,za+0.35))}" fill="{c}" opacity="{rnd.uniform(.5,1):.2f}"/>'
    return out

def neon_city():
    import random; rnd=random.Random(3)
    sc = Scene(dict(edge="#3A2A74", edge_w=0.8, top_edge="#5A3FA8"))
    blds=[(-5,-5,-2.4,-2.4,11),(-1.6,-5.2,1.4,-2.2,8),(2.2,-4.8,4.8,-1.8,12),(5.6,-5,8.2,-2.2,7),(8.8,-4.6,11.4,-1.6,10),
          (-5.2,-1.4,-2.2,1.6,7),(-4.8,2.4,-1.8,5,12),(-5,5.8,-2.2,8.2,8),(-4.6,8.8,-1.6,11.4,10)]
    out=""
    for (x0,y0,x1,y1,h) in sorted(blds,key=lambda b:b[2]+b[3]):
        out += sc.boxsvg(x0,y0,x1,y1,-0.5,h,"#1A1140", top="#241752")
        cols=["#2DE2E6","#FF3EA5","#FFD23F","#B48CFF","#2DE2E6"]
        out += '<g filter="url(#winblur)">' + _face_win(x0,x1,y1+0.01,-0.5,h,cols,rnd) + _face_win_x(y0,y1,x1+0.01,-0.5,h,cols,rnd) + '</g>'
        # antena / luz no topo
        a=P((x0+x1)/2,(y0+y1)/2,h); out+=f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{a[0]:.1f}" y2="{a[1]-18:.1f}" stroke="#5A3FA8" stroke-width="2"/><circle cx="{a[0]:.1f}" cy="{a[1]-19:.1f}" r="2.5" fill="#FF3EA5" filter="url(#glow)"/>'
    # outdoor holografico num predio
    out += f'<polygon points="{pts(P(2.6,-1.79,5.5),P(4.4,-1.79,5.5),P(4.4,-1.79,8.2),P(2.6,-1.79,8.2))}" fill="#FF3EA5" opacity=".85" filter="url(#glow)"/>'
    c=P(3.5,-1.79,6.85); out+=f'<g transform="matrix(1,0.579,0,1,{c[0]-14:.1f},{c[1]+6:.1f})"><text x="0" y="0" font-family="Chakra Petch,sans-serif" font-weight="700" font-size="13" fill="#130A2B">24H</text></g>'
    out += f'<polygon points="{pts(P(-1.79,3,6.5),P(-1.79,4.6,6.5),P(-1.79,4.6,8.6),P(-1.79,3,8.6))}" fill="#2DE2E6" opacity=".8" filter="url(#glow)"/>'
    # brilho do horizonte
    out += '<ellipse cx="195" cy="70" rx="260" ry="60" fill="#FF3EA5" opacity=".10" filter="url(#bigglow)"/>'
    return out

def neon_props(sc):
    G='filter="url(#glow)"'
    # fitas de LED na base das paredes do fundo
    a,b,c=P(0.02,10,0.05),P(0.02,0.02,0.05),P(10,0.02,0.05)
    sc.back.append(f'<polyline points="{a[0]:.1f},{a[1]:.1f} {b[0]:.1f},{b[1]:.1f} {c[0]:.1f},{c[1]:.1f}" fill="none" stroke="#2DE2E6" stroke-width="2.5" {G}/>')
    # letreiro de neon RUMO na parede
    c=P(0,4.0,1.55)
    sc.back.append(f'<g transform="matrix(1,-0.579,0,1,{c[0]:.1f},{c[1]:.1f})"><text x="0" y="0" font-family="Chakra Petch,sans-serif" font-weight="700" font-size="22" fill="#FFD1EA" stroke="#FF3EA5" stroke-width="1.4" {G}>RUMO</text></g>')
    # raio de neon na parede esquerda
    c=P(5.5,0,1.5)
    sc.back.append(f'<g transform="matrix(1,0.579,0,1,{c[0]:.1f},{c[1]:.1f})"><path d="M10 -26 L2 -10 L9 -10 L4 4 L16 -14 L9 -14 L14 -26Z" fill="none" stroke="#FFD23F" stroke-width="1.8" stroke-linejoin="round" {G}/></g>')
    # underglow sob cama e sofa
    for (x0,y0,x1,y1,col) in [(0.1,0.1,2.4,3.4,"#FF3EA5"),(0.05,5.7,1.2,9.3,"#2DE2E6"),(6.2,5.8,8.2,7.7,"#B48CFF")]:
        sc.under.append(sc.poly([P(x0-0.2,y0-0.2,0.01),P(x1+0.2,y0-0.2,0.01),P(x1+0.2,y1+0.2,0.01),P(x0-0.2,y1+0.2,0.01)], col, extra='opacity=".45" filter="url(#bigglow)"'))
    # monitores do setup no quarto
    sc.raw(0.9+4.8+0.2, sc.poly([P(0.52,3.95,1.0),P(0.52,4.75,1.0),P(0.52,4.75,1.55),P(0.52,3.95,1.55)], "#2DE2E6", extra='opacity=".9" '+G))
    # holograma sobre a mesa da cozinha
    c=P(7.2,6.75,0.9)
    sc.raw(8.1+7.6+0.3, f'<polygon points="{c[0]-14:.1f},{c[1]:.1f} {c[0]+14:.1f},{c[1]:.1f} {c[0]+6:.1f},{c[1]-34:.1f} {c[0]-6:.1f},{c[1]-34:.1f}" fill="#2DE2E6" opacity=".14"/>')
    # planta holografica
    c=P(4.45,9.45,0.9)
    sc.box(4.2,9.2,4.7,9.7,0,0.45,"#2B1D5C")
    sc.raw(4.7+9.7+0.2, f'<circle cx="{c[0]:.1f}" cy="{c[1]:.1f}" r="11" fill="none" stroke="#6EF5A8" stroke-width="1.5" {G}/><ellipse cx="{c[0]:.1f}" cy="{c[1]:.1f}" rx="11" ry="4" fill="none" stroke="#6EF5A8" stroke-width="1"/><ellipse cx="{c[0]:.1f}" cy="{c[1]:.1f}" rx="4" ry="11" fill="none" stroke="#6EF5A8" stroke-width="1"/>')
    # maquina de venda na calcada
    sc.box(12.2,10.6,13.0,11.4,-0.5,1.9,"#2B1D5C", top="#3A2A74")
    sc.raw(13.0+11.4+0.05, sc.poly([P(12.3,11.41,-0.2),P(12.9,11.41,-0.2),P(12.9,11.41,1.6),P(12.3,11.41,1.6)], "#FF3EA5", extra='opacity=".85" '+G) +
           sc.poly([P(13.01,10.7,0.6),P(13.01,11.3,0.6),P(13.01,11.3,1.6),P(13.01,10.7,1.6)], "#2DE2E6", extra='opacity=".8"'))
    # poste de luz
    a=P(9.2,12.2,-0.5); b=P(9.2,12.2,3.0)
    sc.raw(9.2+12.2+0.1, f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#3A2A74" stroke-width="4"/><line x1="{b[0]:.1f}" y1="{b[1]:.1f}" x2="{b[0]+18:.1f}" y2="{b[1]+6:.1f}" stroke="#3A2A74" stroke-width="4"/>'
           f'<circle cx="{b[0]+18:.1f}" cy="{b[1]+8:.1f}" r="5" fill="#FFF3C4" {G}/><polygon points="{b[0]+18:.1f},{b[1]+10:.1f} {b[0]-4:.1f},{a[1]+6:.1f} {b[0]+46:.1f},{a[1]+2:.1f}" fill="#FFE9A8" opacity=".08"/>')
    # drone
    d=P(15.5,8.5,4.2)
    sc.raw(60, f'<g {G}><rect x="{d[0]-10:.1f}" y="{d[1]-3:.1f}" width="20" height="6" rx="3" fill="#3A2A74"/><line x1="{d[0]-16:.1f}" y1="{d[1]-6:.1f}" x2="{d[0]-4:.1f}" y2="{d[1]-6:.1f}" stroke="#2DE2E6" stroke-width="2"/><line x1="{d[0]+4:.1f}" y1="{d[1]-6:.1f}" x2="{d[0]+16:.1f}" y2="{d[1]-6:.1f}" stroke="#2DE2E6" stroke-width="2"/><circle cx="{d[0]:.1f}" cy="{d[1]+4:.1f}" r="2" fill="#FF3EA5"/></g>')
    # banco
    sc.box(4.6,12.4,6.2,12.8,-0.5,0.1,"#2B1D5C", top="#FF3EA5")

def house_svg(theme):
    t = THEMES[theme]; sc = Scene(t)
    s = '<svg viewBox="0 0 390 596" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    s += '<defs><filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
    s += '<radialGradient id="vig" cx="50%" cy="45%" r="70%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".18"/></radialGradient></defs>'
    s += f'<rect width="390" height="596" fill="{t["bg"]}"/>'
    if theme=="neon":
        s += '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05030F"/><stop offset=".22" stop-color="#2A0B45"/><stop offset=".34" stop-color="#5A1259"/><stop offset=".5" stop-color="#0D0820"/></linearGradient>'
        s += '<pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#FFFFFF" opacity=".035"/></pattern>'
        s += '<filter id="bigglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter><filter id="winblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.8"/></filter></defs>'
        s += '<rect width="390" height="596" fill="url(#sky)"/>'
        s += neon_city()
    if theme=="natal":
        import random; random.seed(4)
        for _ in range(40):
            s += f'<circle cx="{random.uniform(0,390):.0f}" cy="{random.uniform(0,596):.0f}" r="{random.uniform(1.5,3):.1f}" fill="#FFFFFF" opacity=".9"/>'
    # chao do mundo + laje da casa
    if theme!="neon":
        sc.back.append(sc.poly([P(-12,-12,-0.5),P(24,-12,-0.5),P(24,26,-0.5),P(-12,26,-0.5)], t["grass"]))
        for k in range(-12,26,2):
            a,b=P(k,-12,-0.5),P(k,26,-0.5); sc.back.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#FFFFFF" stroke-opacity=".12" stroke-width="1"/>')
    else:
        sc.back.append(sc.poly([P(-1.5,-1.5,-0.5),P(24,-1.5,-0.5),P(24,26,-0.5),P(-1.5,26,-0.5)], "#120A2C"))
        for k in range(-1,26):
            a,b=P(k,-1.5,-0.5),P(k,26,-0.5); sc.back.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#2A1B5C" stroke-width="1"/>')
            a,b=P(-1.5,k,-0.5),P(24,k,-0.5); sc.back.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#2A1B5C" stroke-width="1"/>')
        # rua na frente da casa
        sc.back.append(sc.poly([P(-1.5,12.4,-0.5),P(24,12.4,-0.5),P(24,16,-0.5),P(-1.5,16,-0.5)], "#0A0618"))
        for k in range(0,24,2):
            sc.back.append(sc.poly([P(k,14.1,-0.5),P(k+1,14.1,-0.5),P(k+1,14.3,-0.5),P(k,14.3,-0.5)], "#FFD23F", extra='filter="url(#glow)"'))
        a,b=P(-1.5,12.4,-0.5),P(24,12.4,-0.5); sc.back.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#2DE2E6" stroke-width="2" filter="url(#glow)"/>')
        # pocas refletindo neon
        for (gx,gy,rx,col) in [(6,13.2,26,"#FF3EA5"),(12.5,11.2,22,"#2DE2E6"),(15,14.5,30,"#B48CFF"),(2.5,15,24,"#2DE2E6")]:
            x,y=P(gx,gy,-0.5); sc.back.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx}" ry="{rx*0.4:.1f}" fill="{col}" opacity=".22"/><ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx*0.6:.1f}" ry="{rx*0.2:.1f}" fill="{col}" opacity=".25"/>')
    sc.back.append(sc.boxsvg(0,0,10,10,-0.5,0,t["slab"]))
    # pisos
    fl=t["floor"]
    sc.flat(0,0,5,5,0,fl["q"]); sc.flat(5,0,10,4,0,fl["b"]); sc.flat(5,4,10,10,0,fl["c"]); sc.flat(0,5,5,10,0,fl["s"])
    # padrao de piso (tabuas/azulejo)
    for i in range(1,5):
        a,b=P(i,0,0),P(i,5,0); sc.under.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{t["tiles"]}" stroke-width="1"/>')
        a,b=P(i,5,0),P(i,10,0); sc.under.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{t["tiles"]}" stroke-width="1"/>')
    for i in range(6,10):
        a,b=P(i,0,0),P(i,4,0); sc.under.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{t["tiles"]}" stroke-width="1"/>')
    for j in range(1,4):
        a,b=P(5,j,0),P(10,j,0); sc.under.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{t["tiles"]}" stroke-width="1"/>')
    for i in range(6,10):
        for j in (5,6,7,8,9):
            pass
    # caminho do quintal
    sc.flat(1.5,10,2.7,11.9,-0.45,t["path"]); sc.flat(2.7,10.9,9.5,11.9,-0.45,t["path"])
    # paredes do fundo (altas)
    WH=2.6
    sc.back.append(sc.boxsvg(-0.25,-0.25,0,10,0,WH,t["wall"], top=t["wall_top"], glow=theme=="neon"))
    sc.back.append(sc.boxsvg(0,-0.25,10,0,0,WH,t["wall"], top=t["wall_top"], glow=theme=="neon"))
    # janelas nas paredes do fundo
    for (x0,x1) in [(1.2,3.2),(6.5,8.5)]:
        win = "#9FC7E8" if theme!="neon" else "#2DE2E6"
        sc.back.append(sc.poly([P(x0,0.01,0.9),P(x1,0.01,0.9),P(x1,0.01,2.0),P(x0,0.01,2.0)], win, "#FFFFFF" if theme!="neon" else "#FF3EA5", 1.5, 'opacity=".85"'))
    sc.back.append(sc.poly([P(0.01,6.5,0.9),P(0.01,8.5,0.9),P(0.01,8.5,2.0),P(0.01,6.5,2.0)], "#9FC7E8" if theme!="neon" else "#2DE2E6", "#FFFFFF" if theme!="neon" else "#FF3EA5", 1.5, 'opacity=".85"'))
    if theme=="natal":
        for i in range(0,21):
            x = i*0.5; a = P(x,0,WH+0.05)
            col = ["#B91C3A","#E9B949","#1E6B4A"][i%3]
            sc.back.append(f'<circle cx="{a[0]:.1f}" cy="{a[1]+3:.1f}" r="2.6" fill="{col}"/>')
        for i in range(0,21):
            y = i*0.5; a = P(0,y,WH+0.05)
            col = ["#E9B949","#B91C3A","#1E6B4A"][i%3]
            sc.back.append(f'<circle cx="{a[0]:.1f}" cy="{a[1]+3:.1f}" r="2.6" fill="{col}"/>')
    # paredes internas (baixas), quebradas em segmentos para ordenar
    IW=1.1; T=0.14
    def wall_x(x, y0, y1):  # parede ao longo de y em x fixo
        y=y0
        while y < y1-1e-6:
            ye=min(y+0.5,y1); sc.box(x,y,x+T,ye,0,IW,t["iwall"], top=t["wall_top"] if theme=="neon" else shade(t["iwall"],.9)); y=ye
    def wall_y(y, x0, x1):
        x=x0
        while x < x1-1e-6:
            xe=min(x+0.5,x1); sc.box(x,y,xe,y+T,0,IW,t["iwall"], top=t["wall_top"] if theme=="neon" else shade(t["iwall"],.9)); x=xe
    wall_x(5,0,1.6); wall_x(5,2.8,6.4); wall_x(5,7.8,10)
    wall_y(5,0,2.6); wall_y(5,3.8,5)
    wall_y(4,5,6.2); wall_y(4,7.4,10)
    # QUARTO
    sc.box(0.2,0.2,2.3,3.3,0,0.55,t["wood2"])
    sc.box(0.25,0.25,2.25,3.25,0.55,0.85,t["bed"])
    sc.box(0.35,0.3,2.15,1.0,0.85,1.05,t["pillow"])
    sc.box(3.5,0.1,4.8,0.85,0,2.4,t["wood"])
    sc.box(0.1,3.9,0.9,4.8,0,0.95,t["wood"])
    sc.box(0.15,3.95,0.5,4.7,0.95,1.5,t["screen"])
    sc.flat(2.6,1.6,4.4,3.6,0.01,t["rug"],.55)
    # BANHEIRO
    sc.box(7.9,0.15,9.85,1.85,0,0.75,t["white"])
    sc.flat(8.1,0.35,9.65,1.65,0.76,t["water"])
    sc.box(5.35,0.15,6.05,0.8,0,0.55,t["white"]); sc.box(5.35,0.15,6.05,0.35,0.55,1.15,t["white"])
    sc.box(6.6,0.1,7.5,0.75,0,1.05,t["wood"], top=t["white"])
    # COZINHA
    sc.box(9.15,4.3,9.9,7.9,0,1.05,t["white"], top=t["counter_top"])
    sc.box(9.05,8.1,9.9,9.4,0,2.4,t["metal"])
    sc.box(6.3,5.9,8.1,7.6,0.75,0.9,t["wood"])
    sc.box(6.4,6.0,6.6,6.2,0,0.75,t["wood2"]); sc.box(7.8,7.3,8.0,7.5,0,0.75,t["wood2"])
    sc.box(6.6,7.9,7.2,8.5,0,0.5,t["wood2"]); sc.box(7.4,7.9,8.0,8.5,0,0.5,t["wood2"])
    # SALA
    sc.flat(1.6,6.2,3.8,9.2,0.01,t["rug"],.5)
    sc.box(0.15,5.8,1.1,9.2,0,0.5,t["sofa"])
    sc.box(0.15,5.8,0.45,9.2,0.5,1.1,t["sofa"])
    sc.box(4.1,6.4,4.8,8.6,0,0.55,t["wood2"])
    sc.box(4.45,6.7,4.6,8.3,0.55,1.55,t["tv"], top=t["tv"])
    sc.raw(4.4+8.3+0.1, sc.poly([P(4.44,6.8,0.65),P(4.44,8.2,0.65),P(4.44,8.2,1.45),P(4.44,6.8,1.45)], t["screen"], extra='opacity=".9"'))
    if theme=="natal":
        def xtree(gx,gy,h,w,key,lights=True):
            bx,by = P(gx,gy,0 if gx<=10 and gy<=10 else -0.5)
            out = f'<ellipse cx="{bx:.1f}" cy="{by:.1f}" rx="{w*0.9:.1f}" ry="{w*0.4:.1f}" fill="#000" opacity=".12"/>'
            out += f'<rect x="{bx-w*0.12:.1f}" y="{by-h*0.14:.1f}" width="{w*0.24:.1f}" height="{h*0.16:.1f}" fill="#6B4428"/>'
            tiers = 4
            for k in range(tiers):
                tb = by - h*0.12 - k*h*0.2
                tw = w*(1-k*0.2)
                tt = tb - h*0.34
                col = ["#17603F","#1B6E48","#1F7A50","#238657"][k]
                out += f'<polygon points="{bx-tw:.1f},{tb:.1f} {bx+tw:.1f},{tb:.1f} {bx:.1f},{tt:.1f}" fill="{col}"/>'
                out += f'<polygon points="{bx:.1f},{tt:.1f} {bx+tw:.1f},{tb:.1f} {bx+tw*0.15:.1f},{tb:.1f}" fill="#0F4A30" opacity=".45"/>'
                # neve na borda de cada camada
                out += f'<path d="M{bx-tw:.1f},{tb:.1f} Q{bx-tw*0.5:.1f},{tb-5:.1f} {bx:.1f},{tb-1:.1f} Q{bx+tw*0.5:.1f},{tb-5:.1f} {bx+tw:.1f},{tb:.1f} L{bx+tw*0.8:.1f},{tb-6:.1f} Q{bx:.1f},{tb-10:.1f} {bx-tw*0.8:.1f},{tb-6:.1f}Z" fill="#FFFFFF"/>'
                if lights:
                    for j,f in enumerate((-0.6,-0.2,0.2,0.6)):
                        cl = ["#F2C14E","#B91C3A","#FFFFFF","#5BC0EB"][(j+k)%4]
                        out += f'<circle cx="{bx+tw*f:.1f}" cy="{tb-8-abs(f)*-2:.1f}" r="{max(2,w*0.07):.1f}" fill="{cl}"/>'
            top = by - h*0.12 - (tiers-1)*h*0.2 - h*0.34
            r = max(5,w*0.22)
            star = " ".join(f"{bx+math.cos(math.radians(-90+i*36))*(r if i%2==0 else r*0.45):.1f},{top+math.sin(math.radians(-90+i*36))*(r if i%2==0 else r*0.45):.1f}" for i in range(10))
            out += f'<polygon points="{star}" fill="#F2C14E" stroke="#C9952A" stroke-width="1"/>'
            sc.raw(key, out)
        # arvore de natal grande no quintal (destaque do tema)
        xtree(16.4,10.4,140,40,40)
        xtree(8.6,15.6,74,22,30,lights=False)
        # arvorezinha na sala, com presentes
        xtree(4.45,5.55,64,18,4.6+5.7+0.3,lights=True)
        sc.box(3.7,5.3,4.05,5.65,0,0.35,"#B91C3A", top="#D33A55"); sc.box(4.75,5.9,5.0,6.25,0,0.3,"#3456D9", top="#5B79E8")
        # neve no chao: montes e boneco de neve
        for (gx,gy,rx) in [(10.8,10.6,30),(9.2,14.2,40),(14.5,9.5,34),(4.5,14.6,46),(15.5,13.5,30)]:
            x,y = P(gx,gy,-0.5)
            sc.raw(gx+gy-1, f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx}" ry="{rx*0.42:.1f}" fill="#FFFFFF"/><ellipse cx="{x+rx*0.15:.1f}" cy="{y+rx*0.12:.1f}" rx="{rx*0.8:.1f}" ry="{rx*0.25:.1f}" fill="#D9E8F2" opacity=".7"/>')
        sx,sy = P(10.6,14.4,-0.5)
        sc.raw(10.6+14.4+0.2, f'<ellipse cx="{sx:.1f}" cy="{sy:.1f}" rx="20" ry="7" fill="#000" opacity=".1"/>'
               f'<circle cx="{sx:.1f}" cy="{sy-14:.1f}" r="16" fill="#FFFFFF" stroke="#D2E2EE" stroke-width="1.5"/>'
               f'<circle cx="{sx:.1f}" cy="{sy-38:.1f}" r="11" fill="#FFFFFF" stroke="#D2E2EE" stroke-width="1.5"/>'
               f'<rect x="{sx-12:.1f}" y="{sy-29:.1f}" width="24" height="5" rx="2" fill="#B91C3A"/><rect x="{sx+5:.1f}" y="{sy-29:.1f}" width="5" height="14" rx="2" fill="#B91C3A"/>'
               f'<circle cx="{sx-4:.1f}" cy="{sy-40:.1f}" r="1.6" fill="#1C2440"/><circle cx="{sx+4:.1f}" cy="{sy-40:.1f}" r="1.6" fill="#1C2440"/>'
               f'<polygon points="{sx:.1f},{sy-37:.1f} {sx+10:.1f},{sy-35:.1f} {sx:.1f},{sy-34:.1f}" fill="#F28C28"/>'
               f'<rect x="{sx-9:.1f}" y="{sy-52:.1f}" width="18" height="4" fill="#1C2440"/><rect x="{sx-6:.1f}" y="{sy-62:.1f}" width="12" height="11" fill="#1C2440"/>'
               f'<circle cx="{sx:.1f}" cy="{sy-18:.1f}" r="1.8" fill="#1C2440"/><circle cx="{sx:.1f}" cy="{sy-10:.1f}" r="1.8" fill="#1C2440"/>')
        # banco com neve
        sc.box(4.6,12.4,6.2,12.8,-0.5,0.1,t["wood"], top="#FFFFFF")
        # guirlandas nas janelas
        for (gx,gy) in [(2.2,0),(7.5,0)]:
            x,y = P(gx,gy,2.35)
            sc.back.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="8" fill="none" stroke="#1E6B4A" stroke-width="4"/><circle cx="{x:.1f}" cy="{y+7:.1f}" r="2.5" fill="#B91C3A"/>')
    elif theme=="neon":
        neon_props(sc)
    else:
        # planta
        sc.box(4.2,9.2,4.7,9.7,0,0.45,t["pot"])
        c = P(4.45,9.45,1.0); sc.raw(4.7+9.7+0.2, f'<circle cx="{c[0]:.1f}" cy="{c[1]:.1f}" r="11" fill="{t["leaf"]}"/><circle cx="{c[0]-6:.1f}" cy="{c[1]+3:.1f}" r="7" fill="{shade(t["leaf"],.85)}"/>')
        # arvore do quintal
        sc.box(12.9,12.4,13.15,12.65,-0.5,0.9,"#7A5236" if theme!="neon" else "#3A2A74")
        leaf = "#4E9F57" if theme=="classico" else "#2DE2E6"
        c = P(13.02,12.52,1.6)
        sc.raw(13.15+12.65+0.1, f'<circle cx="{c[0]:.1f}" cy="{c[1]:.1f}" r="22" fill="{leaf}" {"opacity=.55 filter=url(#glow)" if theme=="neon" else ""}/><circle cx="{c[0]-9:.1f}" cy="{c[1]+6:.1f}" r="13" fill="{shade(leaf,.85)}" {"opacity=.55" if theme=="neon" else ""}/>')
        sc.box(4.6,12.4,6.2,12.8,-0.5,0.1,t["wood"])
    s += sc.render()
    if theme=="natal":
        import random; random.seed(11)
        for _ in range(70):
            x,y,r = random.uniform(0,390),random.uniform(0,596),random.choice([1.5,2,2.5,3])
            s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#FFFFFF" opacity="{random.uniform(.6,.95):.2f}"/>'
    if theme=="neon":
        import random; random.seed(7)
        for _ in range(90):
            x,y = random.uniform(-20,400),random.uniform(0,596); L=random.uniform(8,16)
            s += f'<line x1="{x:.0f}" y1="{y:.0f}" x2="{x-L*0.25:.0f}" y2="{y+L:.0f}" stroke="#9BE7FF" stroke-width="1" opacity="{random.uniform(.15,.4):.2f}"/>'
        s += '<rect width="390" height="596" fill="url(#scan)"/>'
    s += '<rect width="390" height="596" fill="url(#vig)"/>' if theme!="neon" else ""
    return s + '</svg>'

def mk(gx,gy,emoji,label,kind="",time=""):
    x,y = P(gx,gy,1.5)
    big = "now" in kind
    hb = 62 if big else 46
    top = y - hb - 6
    badge = ""
    if "done" in kind: badge = f'<span class="badge">{ic("check",3.5)}</span>'
    if "cluster" in kind: badge = f'<span class="badge">{label.split()[0]}</span>'
    tm = f'<span class="time">{time}</span>' if time else ""
    return f'<div class="mk {kind}" style="left:{x:.0f}px;top:{top:.0f}px"><div class="bub">{emoji}{badge}{tm}</div><div class="tail"></div><div class="lb">{label}</div></div>'

PINS = [
    (3.0,7.6,"📚","Lição de casa","now"),
    (7.2,6.6,"🍽️","3 tarefas","cluster"),
    (1.6,1.8,"🧺","Guardar roupa",""),
    (6.4,1.2,"🧼","Lavar as mãos","done"),
    (7.0,11.6,"🪴","Regar plantas","sched","17:00"),
    (11.6,8.2,"🔬","Ciências · amanhã","school"),
]

def map_screen(theme, extra="", ini="B", name="Bia"):
    tcls = {"classico":"","natal":"t-natal","neon":"t-neon"}[theme]
    body = status() + header(name=name, ini=ini) + controls("mapa")
    body += '<div class="map">' + house_svg(theme)
    body += f'<div class="zoom"><span>+</span><span>−</span></div>'
    body += "".join(mk(*p) for p in PINS)
    body += f'''<div class="nowcard"><div class="ic">📚</div><div class="tx"><small>Agora · Sala</small><b>Lição de casa</b></div><div class="go">Começar</div></div>'''
    body += '</div>' + extra + tabbar("dia") + home()
    return f'<div class="screen {tcls}">{body}</div>'

# ================= TELAS =================
def scr_login_who():
    return f'''<div class="screen">{status()}<div class="login"><div class="logo"><i>{ic("compass",2.4)}</i>Rumo</div>
<h2>Quem está usando?</h2><p>Toque no seu perfil</p>
<div class="who-grid"><div class="who-card"><i style="background:#3456D9">B</i><b>Bia</b></div>
<div class="who-card"><i style="background:#12805F">T</i><b>Theo</b></div></div></div>
<div class="actions"><div class="btn soft">Entrar como responsável</div></div>{home()}</div>'''

def scr_login_pin():
    keys = "".join(f"<span>{k}</span>" for k in "123456789")
    return f'''<div class="screen">{status()}<div class="topbar"><div class="iconbtn">{ic("back")}</div></div>
<div class="login" style="padding-top:6px"><div class="ava" style="width:80px;height:80px;font-size:32px;border-radius:24px;margin:0 auto">B</div>
<h2 style="margin-top:18px">Bia</h2><p>Digite seu PIN</p>
<div class="pin-dots"><i class="f"></i><i class="f"></i><i></i><i></i></div></div>
<div class="keypad">{keys}<span class="x">Esqueci o PIN</span><span>0</span><span class="x">Apagar</span></div>{home()}</div>'''

def scr_lista():
    return f'''<div class="screen">{status()}{header()}{controls("lista")}
<div class="scroll">
<div class="collapsed"><span>{""}Manhã · 4 de 4 feitas</span><span>Ver</span></div>
<div class="period"><span class="l">{ic("sunset")}Tarde</span><span class="now-tag">Agora</span></div>
<div class="hero"><div class="top"><div class="tile">📚</div><div><h3>Lição de casa</h3><div class="meta">Sala · 25 min · Matemática</div><span class="chip p">{ic("starf",0)} 20 pontos</span></div></div>
<div class="btn">Começar</div></div>
<div style="height:8px"></div>
<div class="card"><div class="ic">🍽️</div><div class="tx"><b>Cozinha · 3 tarefas</b><span>Você escolhe a ordem</span></div><span class="st">★ 35</span></div>
<div class="card sched"><div class="ic">🪴</div><div class="tx"><b>Regar as plantas</b><span>Lá fora · 10 min</span></div><span class="st time">17:00</span></div>
<div class="card school"><div class="ic">🔬</div><div class="tx"><b>Trabalho de ciências</b><span>Entrega amanhã</span></div><span class="st sch">Escola</span></div>
<div class="collapsed"><span>Noite · 3 atividades</span><span>Ver</span></div>
</div>{tabbar("dia")}{home()}</div>'''

def scr_theme_picker():
    cards=""
    for key,name in [("classico","Clássico"),("neon","Neon"),("natal","Natal")]:
        on = key=="classico"
        cards += f'<div class="thm{" on" if on else ""}"><div class="pv"><div>{house_svg(key)}</div></div><b>{name}{ic("check",3) if on else ""}</b></div>'
    sheet = f"""<div class="scrim"></div><div class="sheet"><div class="grab"></div><h3>Tema do mapa</h3>
<div class="sub">Escolha o visual da sua casa. Dá para trocar quando quiser.</div>
<div class="thm-grid">{cards}</div><div class="btn" style="margin-top:16px">Usar Clássico</div></div>"""
    return map_screen("classico", extra=sheet)

def scr_cluster_open():
    sheet = f'''<div class="scrim"></div><div class="sheet"><div class="grab"></div><h3>Cozinha</h3><div class="sub">3 tarefas nesta tarde. Faça na ordem que preferir.</div>
<div class="card"><div class="ic">🍽️</div><div class="tx"><b>Lavar a louça do lanche</b><span>10 min</span></div><span class="st">★ 10</span></div>
<div class="card"><div class="ic">🛒</div><div class="tx"><b>Guardar as compras</b><span>10 min</span></div><span class="st">★ 10</span></div>
<div class="card sched"><div class="ic">🥕</div><div class="tx"><b>Ajudar no jantar</b><span>20 min</span></div><span class="st time">18:30</span></div></div>'''
    return map_screen("classico", extra=sheet)

def scr_escolho():
    opts = [("🦖","Contos de dinossauros","Livro · 15 min"),("🚀","Revista de ciências","Revista · 15 min"),("🗺️","Aventura na floresta","Livro · 15 min")]
    cards = ""
    for i,(e,t,m) in enumerate(opts):
        sel = i==1
        cards += f'<div class="card" style="min-height:88px;{"border:2px solid var(--primary)" if sel else ""}"><div class="ic" style="width:60px;height:60px;font-size:32px">{e}</div><div class="tx"><b>{t}</b><span>{m}</span></div>{f"<span class=st style=background:var(--primary);color:#fff>Escolhida</span>" if sel else ""}</div>'
    return f'''<div class="screen">{status()}<div class="topbar"><div class="iconbtn">{ic("back")}</div><div class="ttl">Leitura</div></div>
<div style="padding:8px 20px 0"><h2 style="font-family:var(--font-display);font-size:26px;font-weight:700;line-height:1.2">Escolha uma opção</h2>
<p style="font-size:16px;color:var(--muted);margin-top:4px">Todas valem 15 pontos.</p></div>
<div style="padding:16px 16px 0">{cards}</div>
<div class="actions"><div class="btn">Começar leitura</div></div>{home()}</div>'''

def ring_svg(size, frac, col, track="var(--line)", sw=14):
    r = size/2 - sw/2 - 2; c = 2*math.pi*r
    return f'<svg viewBox="0 0 {size} {size}"><circle cx="{size/2}" cy="{size/2}" r="{r}" fill="none" stroke="{track}" stroke-width="{sw}"/><circle cx="{size/2}" cy="{size/2}" r="{r}" fill="none" stroke="{col}" stroke-width="{sw}" stroke-linecap="round" stroke-dasharray="{c*frac:.1f} {c:.1f}" transform="rotate(-90 {size/2} {size/2})"/></svg>'

def scr_guiada(help_sheet=False):
    steps = [("ok","Pegar escova e pasta"),("cur","Escovar os dentes de cima"),("","Escovar os dentes de baixo"),("","Enxaguar")]
    ms = "".join(f'<div class="{c}"><em>{"✓" if c=="ok" else i+1}</em>{t}</div>' for i,(c,t) in enumerate(steps))
    sheet = ""
    if help_sheet:
        sheet = f'''<div class="scrim"></div><div class="sheet"><div class="grab"></div>
<h3>Pedido de ajuda enviado</h3>
<div class="sub">Seus responsáveis foram avisados. Você pode pausar enquanto espera ou continuar tentando.</div>
<div class="chip" style="margin:0 0 18px">Pedir ajuda não altera seus pontos</div>
<div style="display:grid;gap:10px"><div class="btn">Continuar tentando</div><div class="btn ghost">{ic("pause")}Pausar tarefa</div></div></div>'''
    return f'''<div class="screen">{status()}<div class="topbar"><div class="iconbtn">{ic("back")}</div><div class="ttl">Escovar os dentes</div><div class="pts">{ic("starf",0)}10</div></div>
<div class="steps-dots"><i class="ok"></i><i class="cur"></i><i></i><i></i></div>
<div class="step-card"><div class="n">Etapa 2 de 4</div><div class="big">🦷</div><h3>Escove os dentes de cima</h3></div>
<div class="timer">{ring_svg(84,0.55,"var(--primary)",sw=10)}<div class="tt"><b>0:40</b><span>restantes nesta etapa</span></div></div>
<div class="mini-steps">{ms}</div>
<div class="actions"><div class="btn">{ic("check",2.8)}Concluir etapa</div>
<div class="two"><div class="btn ghost">{ic("focus")}Modo foco</div><div class="btn help">{ic("help")}Preciso de ajuda</div></div></div>
{sheet}{home()}</div>'''

def scr_foco():
    return f'''<div class="screen t-foco">{status()}
<div class="focus-wrap"><div class="lbl">{ic("belloff")}Notificações pausadas</div>
<h2>Lição de casa</h2><div class="subj">Matemática · página 34</div>
<div class="ring">{ring_svg(260,0.72,"var(--primary)","#33405F",18)}<div class="c"><b>18</b><span>minutos restantes</span></div></div></div>
<div class="actions"><div class="btn">{ic("check",2.8)}Concluir</div>
<div class="two"><div class="btn help">{ic("help")}Preciso de ajuda</div><div class="btn soft" style="border-color:#33405F;color:var(--muted)">Sair do foco</div></div>
<p style="text-align:center;font-size:14px;color:var(--muted)">Para sair, mantenha pressionado por 2 segundos</p></div>{home()}</div>'''

def scr_concluida():
    return f'''<div class="screen">{status()}<div class="done-wrap"><div class="badge">{ic("check",3)}</div>
<h2>Tarefa concluída</h2><p>"Lição de casa" foi enviada para confirmação. Os pontos entram assim que um responsável confirmar.</p></div>
<div class="reward"><div><b>+20 ★</b><span>aguardando confirmação</span></div><div><b>Estudos</b><span>Nível 4 · 30% do próximo</span><div class="bar"><i style="width:30%"></i></div></div></div>
<div class="actions"><div class="btn">Próxima: Regar as plantas</div><div class="btn ghost">Voltar ao mapa</div></div>{home()}</div>'''

def scr_progresso():
    skills = [("🧼","Autocuidado",3,80),("🧩","Organização",2,45),("📚","Estudos",4,30),("🏡","Colaboração em casa",2,60)]
    sk = "".join(f'<div class="skill"><div class="ic">{e}</div><div class="tx"><div>{n}<small>Nível {l}</small></div><div class="bar"><i style="width:{p}%"></i></div></div></div>' for e,n,l,p in skills)
    bd = [("🌅","Manhãs em dia",""),("📖","Leitura constante",""),("🎯","Foco total",""),("🤝","Parceria","lock")]
    bds = "".join(f'<div class="bdg {c}"><i>{e}</i>{t}</div>' for e,t,c in bd)
    wk = "".join(f'<div>{d}<i class="{c}"></i></div>' for d,c in [("S","f"),("T","f"),("Q","h"),("Q",""),("S",""),("S",""),("D","")])
    return f'''<div class="screen">{status()}<div class="title-xl">Progresso</div>
<div class="pbox"><div><b>240 ★</b><span>disponíveis para troca</span></div><div><b>30 ★</b><span>aguardando confirmação</span></div></div>
<div style="padding:0 16px"><div class="kicker">Habilidades</div>{sk}
<div class="kicker">Conquistas</div><div class="badges">{bds}</div>
<div class="kicker">Semana</div><div class="week">{wk}</div></div>
{tabbar("prog")}{home()}</div>'''

def scr_loja():
    items = [("🎬","Escolher o filme de sexta",50),("🍕","Pizza em família",80),("🎮","1h extra de videogame",120),("🌳","Passeio no parque",150)]
    grid = "".join(f'<div class="item"><div class="em">{e}</div><b>{t}</b><div class="cost">★ {c}</div><div class="btn">Trocar</div></div>' for e,t,c in items)
    return f'''<div class="screen">{status()}<div class="title-xl">Loja de trocas</div>
<div class="wallet"><div><span>Seus pontos</span><b>240 ★</b></div><div style="text-align:right"><span>Pedido aguardando</span><b style="font-size:16px;font-family:var(--font-body)">🎬 Filme de sexta</b></div></div>
<div style="padding:0 16px"><div class="kicker">Combinados da família</div><div class="shop">{grid}</div></div>
{tabbar("loja")}{home()}</div>'''

def scr_hc():
    return f'''<div class="screen t-hc fs4">{status()}{header()}
<div class="scroll" style="top:110px">
<div class="period"><span class="l">Agora</span></div>
<div class="hero"><div class="top"><div class="tile" style="width:100px;height:100px;font-size:54px">📚</div><div><h3>Lição de casa</h3><div class="meta">Sala · 25 min</div></div></div>
<div class="btn">Começar</div></div>
<div class="next-line">Depois: Regar as plantas</div>
</div>{tabbar("dia")}{home()}</div>'''

def scr_dark_lexend():
    return f'''<div class="screen t-dark">{status()}{header()}{controls("lista")}
<div class="scroll">
<div class="period"><span class="l">{ic("sunset")}Tarde</span><span class="now-tag">Agora</span></div>
<div class="hero"><div class="top"><div class="tile">📚</div><div><h3>Lição de casa</h3><div class="meta">Sala · 25 min · Matemática</div><span class="chip p">★ 20 pontos</span></div></div>
<div class="btn">Começar</div></div>
<div style="height:8px"></div>
<div class="card sched"><div class="ic">🪴</div><div class="tx"><b>Regar as plantas</b><span>Lá fora · 10 min</span></div><span class="st time">17:00</span></div>
<div class="card school"><div class="ic">🔬</div><div class="tx"><b>Trabalho de ciências</b><span>Entrega amanhã</span></div><span class="st sch">Escola</span></div>
</div>{tabbar("dia")}{home()}</div>'''

def scr_loja_confirm():
    base = scr_loja().replace('<div class="home"></div></div>','')
    sheet = f"""<div class="scrim"></div><div class="sheet"><div class="grab"></div><h3>Confirmar troca</h3>
<div class="sub">Seu responsável recebe o pedido e confirma. Os pontos ficam reservados até lá.</div>
<div class="confirm-item"><div class="em">🍕</div><div><b>Pizza em família</b><span>★ 80</span></div></div>
<div class="balance"><span>Saldo agora</span><b>240 ★</b></div><div class="balance"><span>Depois da troca</span><b>160 ★</b></div>
<div style="display:grid;gap:10px;margin-top:14px"><div class="btn">Trocar por ★ 80</div><div class="btn ghost">Agora não</div></div></div>"""
    return base + sheet + home() + '</div>'

def scr_loja_ok():
    base = scr_loja().replace('<b>240 ★</b>','<b>160 ★</b>').replace('🎬 Filme de sexta','🍕 Pizza em família')
    toast = f'<div class="toast"><div class="ti">{ic("check",3)}</div><div class="tt"><b>Pedido enviado</b><span>Pizza em família · aguardando o responsável</span></div></div>'
    return base.replace('<nav class="tabbar"', toast + '<nav class="tabbar"', 1)

def scr_dia_feito():
    return f"""<div class="screen">{status().replace("15:20","20:40")}{header(period="Noite", pico="moon")}{controls("lista")}
<div class="scroll"><div class="empty"><div class="em">🌙</div><h3>Tudo feito por hoje</h3>
<p>Você concluiu as 11 atividades do dia. 2 ainda estão esperando confirmação.</p></div>
<div style="margin-top:24px"><div class="period"><span class="l">Amanhã cedo</span></div>
<div class="card school"><div class="ic">🔬</div><div class="tx"><b>Entregar trabalho de ciências</b><span>Escola · quinta</span></div><span class="st sch">Escola</span></div>
<div class="card"><div class="ic">🎒</div><div class="tx"><b>Separar a mochila</b><span>Já dá para deixar pronta hoje</span></div><span class="st">★ 5</span></div></div>
</div>{tabbar("dia")}{home()}</div>"""

def frame(title, desc, screen):
    return f'<div class="frame-wrap"><div class="cap"><b>{title}</b>{desc}</div>{screen}</div>'
def section(title, desc, frames):
    return f'<section class="section"><h2>{title}</h2><p>{desc}</p><div class="row">{"".join(frames)}</div></section>'

html = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rumo · Protótipo v2 · app do aluno</title>{FONTS}<style>{CSS}</style></head><body>
<header class="doc-head"><h1>Rumo: app do aluno (v2)</h1>
<p>Protótipo estático, versão mobile (390 × 844). O turno (manhã, tarde, noite) vem do horário do aparelho; nestas telas são 15h20, então o app mostra a tarde. Atividades com horário marcado aparecem com um selo de hora. Cada tela traz os requisitos que atende.</p></header>
{section("1. Entrada", "O responsável faz o login no aparelho. O aluno só toca no próprio perfil e vai direto para Meu dia. A área dos responsáveis pede a senha deles.", [
  frame("Quem está usando", "RN-03 · RN-06 · RN-07", scr_login_who()),
])}
{section("2. Meu dia: Mapa", "A casa em visão isométrica, com os cômodos, a área externa e as atividades do turno atual. A prioritária tem marcador maior e fica fixa no cartão inferior. Com 3 ou mais atividades no mesmo cômodo, um marcador agrupado substitui os demais.", [
  frame("Mapa", "RN-10 · RN-26 escola · atividade agendada 17:00", map_screen("classico")),
  frame("Cômodo agrupado aberto", "RN-12 a ordem fica a critério do aluno", scr_cluster_open()),
])}
{section("3. Temas do mapa", "O aluno troca o tema quando quiser, pelo botão de pincel no mapa. O tema muda só o visual, nunca o conteúdo. As preferências de acessibilidade definidas pelos responsáveis continuam valendo por cima de qualquer tema (RN-45).", [
  frame("Escolher tema", "RN-45 · troca na hora, pelo próprio aluno", scr_theme_picker()),
  frame("Clássico", "Padrão", map_screen("classico")),
  frame("Neon", "Inspirado na estética de jogos de mundo aberto", map_screen("neon", ini="T", name="Theo")),
  frame("Natal", "Sazonal", map_screen("natal")),
])}
{section("4. Meu dia: Lista", "A mesma rotina em cards, organizada em linha do tempo por turno. É a versão acessível do mapa e abre por padrão no modo simples ou no baixo estímulo.", [
  frame("Lista", "RN-10 · RN-26 · horário marcado em destaque", scr_lista()),
])}
{section("5. Fazendo a tarefa", "Escolher, seguir etapas com temporizador, focar, pedir ajuda sem punição e enviar para confirmação.", [
  frame("Eu escolho", "RN-12 · 1 entre 3 opções dos responsáveis", scr_escolho()),
  frame("Tarefa guiada", "RN-11 · etapas e temporizador visual", scr_guiada()),
  frame("Preciso de ajuda", "RN-16 · aviso sem punição", scr_guiada(True)),
  frame("Modo foco", "RN-13 · sem distrações, relógio visual", scr_foco()),
  frame("Tarefa concluída", "RN-31 · pontos a confirmar · RN-33 habilidade", scr_concluida()),
])}
{section("6. Progresso e Loja", "Recompensa ligada a habilidades, não só a pontos. Os pontos viram experiências combinadas com a família.", [
  frame("Progresso", "RN-14 · RN-33 · RN-34", scr_progresso()),
  frame("Loja de trocas", "RN-15 · RN-23 · RN-32", scr_loja()),
])}
{section("7. Acessibilidade", "Variações aplicadas pelas preferências que os responsáveis configuram.", [
  frame("Alto contraste + fonte nível 4 + modo simples", "RN-40 · RN-41 · RN-43 · UX-01 · UX-04", scr_hc()),
  frame("Tema escuro + fonte para dislexia", "RN-41 · RN-42 (Lexend)", scr_dark_lexend()),
])}
{section("8. Feedback e estados", "Toda ação tem resposta clara (UX-03): confirmação antes de gastar pontos, aviso com o resultado e estado vazio que orienta o próximo passo.", [
  frame("Confirmar troca", "UX-03 · RN-36 pontos reservados", scr_loja_confirm()),
  frame("Pedido enviado", "UX-03 · RN-36", scr_loja_ok()),
  frame("Dia concluído", "UX-03 · estado vazio", scr_dia_feito()),
])}
</body></html>'''

OUT.write_text(html, encoding="utf-8")
print("ok", OUT)
