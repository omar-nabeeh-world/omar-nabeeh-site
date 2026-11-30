# معاينات تصميم الصفحة الرئيسية: /preview/ (مش في الـsitemap، noindex). يتشغل بعد lessons.py وقبل pwa.py
import os,html
os.chdir(os.path.dirname(os.path.abspath(__file__)))
E=html.escape
MAIN=[('/game/','مغامرة بايثون','1f3dd','ابدأ بالكود'),('/stories/','قصص','1f4d6','اختار وعيش'),('/puzzles/','ألغاز','1f9e9','فكّر وركّب'),('/makers/','الصنّاع','1f527','دوايِر وروبوت'),('/library/','المكتبة','1f4da','١٣٠ درس'),('/create/','صنّاع المحتوى','1f3ac','فيديو ومونتاج'),('/videos/','فيديوهات','1f4fa','حلقات عمر ونبيه'),('/album/','ألبومي','1f4d2','اجمع ملصقات'),('/week/','تقرير الأسبوع','1f4ca','للأهل'),('/parents/','للأهل','1f3e0','أدوات وأمان')]
AREAS=[('/safety/','أمان النت','1f6e1'),('/values/','أخلاق وقيم','1f31f'),('/nature/','الطبيعة','1f30d'),('/mech/','ميكاترونيكس','2699'),('/sport/','الرياضة','26bd'),('/shop/','إزاي تشتري صح','1f6d2'),('/feel/','مشاعري','1f49b'),('/body/','جسمي وصحتي','1f34e'),('/friends/','صحابي والناس','1f91d'),('/safe/','السلامة','1f6b8')]
GREETS=['أنا نبيه، وأنا مستنيك!','النهارده هنتعلم كود جديد!','جاهز للمغامرة؟','كل نجمة بتفتحلك حاجة جديدة.','يلا نلعب! اختار حاجة.']
FONT='@font-face{font-family:"Baloo Bhaijaan 2";font-display:swap;font-weight:400 800;src:url(/fonts/baloo-bhaijaan-2-arabic-wght-normal.woff2) format("woff2")}'
BASE=FONT+'''*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;font-family:"Baloo Bhaijaan 2",system-ui,Tahoma,sans-serif;line-height:1.5;min-height:100vh}
a{color:inherit;text-decoration:none}img{display:block}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
a:focus-visible,button:focus-visible{outline:4px solid #1c6f7a;outline-offset:3px}
.sw{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:13px;padding:8px 10px;background:#fff;color:#22303a;border-bottom:1px solid #ddd}.sw a{padding:6px 12px;border-radius:99px;background:#eef3f4;font-weight:700;min-height:32px}.sw a.on{background:#1c6f7a;color:#fff}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}'''
def em(k,s=48): return '<img src="/emoji/%s.webp" alt="" width="%d" height="%d" decoding="async">'%(k,s,s)
SW=lambda n:'<div class="sw" role="navigation" aria-label="معاينات"><a href="/">الموقع الحالي</a>'+''.join('<a href="/preview/%s/"%s>%s</a>'%(k,' class="on" aria-current="page"' if k==n else '',t) for k,t in [('workshop','١ ورشة نبيه'),('notebook','٢ كشكول عمر'),('harah','٣ حارتنا')])+'</div>'
JS='<script>(function(){var g=%s,t=g[Math.floor(Math.random()*g.length)],e=document.getElementById("gr");if(!e)return;if(matchMedia("(prefers-reduced-motion:reduce)").matches){e.textContent=t;return}var i=0;(function k(){e.textContent=t.slice(0,++i);if(i<t.length)setTimeout(k,45)})()})()</script>'%str(GREETS)
def page(slug,title,css,body):
    h='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="%s"><title>%s</title><style>%s%s</style></head><body>%s%s%s</body></html>'%(css.split('/*TC:')[1].split('*/')[0],E(title),BASE,css,SW(slug),body,JS)
    os.makedirs('site/preview/'+slug,exist_ok=True); open('site/preview/%s/index.html'%slug,'w',encoding='utf8').write(h)
# ---------- ١ ورشة نبيه ----------
cssA='''/*TC:#12303a*/
body{background:#12303a;background-image:radial-gradient(#1f4c59 2.2px,transparent 2.6px);background-size:24px 24px;color:#eafcff}
.wrap{max-width:560px;margin:0 auto;padding:14px 14px 40px}
.scr{background:#071a20;border:3px solid #2c6a79;border-radius:22px;padding:14px 16px;display:flex;align-items:center;gap:14px;box-shadow:inset 0 0 24px rgba(0,0,0,.6),0 6px 0 #0a2229}
.scr img{width:74px;height:74px;border-radius:18px;background:#ffd54a;padding:4px;animation:bob 2.6s ease-in-out infinite}
.scr .t{flex:1;min-width:0}.scr small{color:#6fb8c7;font-size:13px;display:block}.scr b{display:block;color:#7cffcb;font-size:21px;text-shadow:0 0 10px rgba(124,255,203,.55);min-height:64px;line-height:1.35}
.leds{display:flex;gap:6px;margin-top:2px}.leds i{width:10px;height:10px;border-radius:50%;background:#ff6b6b;box-shadow:0 0 8px #ff6b6b}.leds i:nth-child(2){background:#ffd54a;box-shadow:0 0 8px #ffd54a;animation:bl 1.6s infinite}.leds i:nth-child(3){background:#7cffcb;box-shadow:0 0 8px #7cffcb;animation:bl 2.2s infinite}
h2{font-size:15px;color:#9fd9e6;margin:22px 4px 10px;letter-spacing:.3px;display:flex;align-items:center;gap:8px}h2:before{content:"";width:10px;height:10px;background:#ffd54a;border-radius:3px;transform:rotate(45deg)}
.g{display:grid;grid-template-columns:1fr 1fr;gap:14px 12px;margin:0;padding:0;list-style:none}
.g>li{display:flex}.c{display:block;width:100%;position:relative;border-radius:20px;padding:14px 12px 12px;min-height:128px;color:#12303a;border-bottom:7px solid rgba(0,0,0,.28);box-shadow:0 5px 0 rgba(0,0,0,.35);transition:transform .08s,border-bottom-width .08s;text-align:center}
.c:active{transform:translateY(5px);border-bottom-width:2px;box-shadow:0 0 0 rgba(0,0,0,.35)}
.c img{margin:0 auto 4px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.2))}.c b{display:block;font-size:17px;line-height:1.25}.c span{display:block;font-size:12.5px;opacity:.78}
.c:before{content:"";position:absolute;top:10px;inset-inline-start:12px;width:9px;height:9px;border-radius:50%;background:#fff;box-shadow:0 0 6px #fff;opacity:.85}
.g>li:nth-child(5n+1) .c{background:#ffd54a}.g>li:nth-child(5n+2) .c{background:#7cffcb}.g>li:nth-child(5n+3) .c{background:#ff9f80}.g>li:nth-child(5n+4) .c{background:#8fd3ff}.g>li:nth-child(5n) .c{background:#d7b8ff}
.g>li:first-child,.g>li:last-child{grid-column:1/-1}.big{min-height:104px;display:flex;align-items:center;gap:14px;text-align:start;padding:14px 18px}.big img{margin:0}.big b{font-size:21px}
.sw2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0;padding:0;list-style:none}
.sw2 a{display:flex;align-items:center;gap:10px;background:#0b222a;border:2px solid #2c6a79;border-radius:99px;padding:6px 12px 6px 8px;min-height:52px;font-weight:700;font-size:15px}
.sw2 a:active{background:#16404b}.sw2 a:after{content:"";margin-inline-start:auto;width:30px;height:16px;border-radius:99px;background:linear-gradient(90deg,#7cffcb 50%,#274a55 50%);box-shadow:inset 0 0 0 2px #0b222a}
.sw2 img{width:30px;height:30px}
.badge{margin:28px auto 0;max-width:260px;text-align:center;position:relative;padding-top:34px}.badge:before{content:"";position:absolute;top:0;left:50%;width:12px;height:34px;background:#ff9f80;transform:translateX(-50%);border-radius:0 0 4px 4px}
.badge .card{background:#fff;color:#12303a;border-radius:18px;padding:14px;box-shadow:0 8px 0 rgba(0,0,0,.3)}.badge img{width:96px;height:96px;border-radius:50%;object-fit:cover;object-position:top;margin:0 auto 6px;border:4px solid #ffd54a}.badge b{display:block}.badge small{color:#5e6b74}
@keyframes bob{50%{transform:translateY(-4px)}}@keyframes bl{50%{opacity:.35}}'''
bodyA='<main class="wrap"><div class="scr"><img src="/icons/icon-192.png" alt="نبيه الروبوت" width="74" height="74"><div class="t"><small>شاشة نبيه</small><b id="gr" aria-live="polite">أنا نبيه، وأنا مستنيك!</b><div class="leds" aria-hidden="true"><i></i><i></i><i></i></div></div></div>'
bodyA+='<h2>اختار وحدة تشغّلها</h2><ul class="g">'
for i,(u,t,k,s) in enumerate(MAIN):
    bodyA+='<li><a class="c%s" href="%s">%s<b>%s</b><span>%s</span></a></li>'%(' big' if i==0 else '',u,em(k,52 if i else 64),E(t),E(s))
bodyA+='</ul><h2>مفاتيح المكتبة</h2><ul class="sw2">'+''.join('<li><a href="%s">%s<span>%s</span></a></li>'%(u,em(k,30),E(t)) for u,t,k in AREAS)+'</ul>'
bodyA+='<div class="badge"><div class="card"><img src="/preview/omar.jpg" alt="عمر" width="96" height="96"><b>عمر وصاحبه الروبوت نبيه</b><small>الورشة مفتوحة لكل الأطفال، من غير حسابات</small></div></div></main>'
page('workshop','ورشة نبيه | معاينة',cssA,bodyA)
# ---------- ٢ كشكول عمر ----------
cssB='''/*TC:#f6efe0*/
body{background:#f6efe0;color:#2b2a33}
.pg{max-width:560px;margin:0 auto;min-height:100vh;padding:18px 62px 50px 16px;position:relative;background:repeating-linear-gradient(transparent 0 33px,#b9d6e6 33px 34px) 0 14px;border-inline-start:0}
.pg:before{content:"";position:absolute;top:0;bottom:0;right:50px;width:2px;background:#e57f7f}
.pg:after{content:"";position:absolute;top:0;bottom:0;right:10px;width:22px;background:radial-gradient(circle at 50% 50%,#c8bda5 0 7px,transparent 8px) 0 0/22px 56px repeat-y}
h1{font-size:34px;margin:6px 0 2px;display:inline-block;transform:rotate(-2deg);background:linear-gradient(transparent 58%,#ffe066 58% 92%,transparent 92%);padding:0 6px}
.sub{margin:0 0 14px;color:#5b5a66;font-size:15px}
.top{display:flex;gap:14px;align-items:flex-start;margin:6px 0 20px}
.pol{background:#fff;padding:8px 8px 6px;box-shadow:0 4px 10px rgba(0,0,0,.2);transform:rotate(3deg);position:relative;flex:none;width:118px;text-align:center}.pol img{width:102px;height:102px;object-fit:cover;object-position:top}.pol b{font-size:15px;display:block;margin-top:2px}
.tape{position:absolute;top:-10px;left:50%;width:54px;height:20px;background:rgba(255,224,102,.75);transform:translateX(-50%) rotate(-4deg);box-shadow:0 1px 2px rgba(0,0,0,.15)}
.say{position:relative;flex:1;background:#fff;border:3px solid #2b2a33;border-radius:22px 22px 4px 22px;padding:10px 14px 10px 14px;box-shadow:4px 4px 0 #2b2a33;transform:rotate(-1deg)}
.say .nb{display:flex;gap:8px;align-items:center}.say img{width:40px;height:40px;border-radius:12px;background:#ffd54a;padding:2px}.say b{font-size:17px;min-height:50px;display:block;line-height:1.3}
.notes{display:grid;grid-template-columns:1fr 1fr;gap:20px 14px;margin:0;padding:0;list-style:none}
.notes>li{display:flex}.n{display:block;width:100%;position:relative;padding:20px 12px 14px;min-height:130px;box-shadow:0 5px 8px rgba(0,0,0,.18);text-align:center;transition:transform .15s}
.n:active{transform:scale(.96) rotate(0)!important}
.n:before{content:"";position:absolute;top:-9px;left:50%;width:44px;height:18px;background:rgba(255,255,255,.7);transform:translateX(-50%) rotate(3deg);box-shadow:0 1px 2px rgba(0,0,0,.18)}
.n:after{content:"";position:absolute;bottom:0;left:0;width:26px;height:26px;background:linear-gradient(225deg,#f6efe0 50%,rgba(0,0,0,.14) 50%);}
.n img{margin:0 auto 4px}.n b{display:block;font-size:18px;line-height:1.25}.n span{display:block;font-size:13px;color:#4b4a55}
.notes>li:nth-child(4n+1) .n{background:#fff3a6;transform:rotate(-1.8deg)}.notes>li:nth-child(4n+2) .n{background:#ffc9d6;transform:rotate(1.6deg)}.notes>li:nth-child(4n+3) .n{background:#c6efd6;transform:rotate(1.2deg)}.notes>li:nth-child(4n) .n{background:#c8e0ff;transform:rotate(-1.4deg)}
h2{font-size:20px;margin:30px 0 10px;display:inline-block;transform:rotate(-1deg);border-bottom:4px wavy #e57f7f;text-decoration:none}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}
.tabs a{display:flex;align-items:center;gap:6px;padding:8px 14px 8px 12px;min-height:46px;border-radius:14px 14px 4px 4px;font-weight:700;font-size:15px;box-shadow:0 3px 0 rgba(0,0,0,.18);border:2px solid #2b2a33}
.tabs a img{width:26px;height:26px}.tabs li:nth-child(3n+1) a{background:#ffd9a8}.tabs li:nth-child(3n+2) a{background:#d9f0ff}.tabs li:nth-child(3n) a{background:#e6dcff}
.foot{margin-top:34px;font-size:14px;color:#5b5a66;text-align:center;transform:rotate(-.6deg)}'''
bodyB='<main class="pg"><h1>كشكول عمر</h1><p class="sub">صفحة جديدة كل يوم. اختار ورقة والصقها في كشكولك.</p>'
bodyB+='<div class="top"><div class="pol"><i class="tape"></i><img src="/preview/omar.jpg" alt="عمر" width="102" height="102"><b>عمر</b></div><div class="say"><div class="nb"><img src="/icons/icon-192.png" alt="نبيه الروبوت" width="40" height="40"><small>نبيه بيقول:</small></div><b id="gr" aria-live="polite">أنا نبيه، وأنا مستنيك!</b></div></div><ul class="notes">'
for u,t,k,s in MAIN: bodyB+='<li><a class="n" href="%s">%s<b>%s</b><span>%s</span></a></li>'%(u,em(k,54),E(t),E(s))
bodyB+='</ul><h2>فواصل الكشكول</h2><ul class="tabs">'+''.join('<li><a href="%s">%s%s</a></li>'%(u,em(k,26),E(t)) for u,t,k in AREAS)+'</ul><p class="foot">مجاني، من غير حسابات ولا إعلانات. جميع الحقوق محفوظة.</p></main>'
page('notebook','كشكول عمر | معاينة',cssB,bodyB)
# ---------- ٣ حارتنا ----------
cssC='''/*TC:#ffcf8a*/
body{background:linear-gradient(#8fd3ff 0,#ffe3b0 260px,#ffd08a 100%) fixed;color:#3b2a1d}
.st{max-width:560px;margin:0 auto;padding:0 12px 40px;position:relative}
.zina{height:64px;margin:0 -12px;background:linear-gradient(#0000,#0000);position:relative;overflow:hidden}
.zina svg{width:100%;height:64px;display:block}
.roof{display:flex;align-items:flex-end;gap:12px;margin:2px 4px 6px}
.roof img{width:76px;height:76px;border-radius:20px;background:#ffd54a;padding:4px;box-shadow:0 5px 0 #c98a1a;animation:bob 2.8s ease-in-out infinite}
.bub{flex:1;background:#fff;border-radius:20px 20px 20px 4px;padding:8px 14px;box-shadow:0 3px 0 rgba(0,0,0,.12);font-weight:700;font-size:18px;min-height:60px;line-height:1.35}
h1{font-size:30px;margin:10px 4px 2px;color:#7a2e0e}.sub{margin:0 4px 16px;font-size:15px;color:#6b4a2b}
.row{display:grid;grid-template-columns:1fr 1fr;gap:12px 14px;margin:0;padding:0 0 16px;list-style:none;border-bottom:10px solid #b98a5a;background:linear-gradient(#0000 calc(100% - 10px),#8a5f36 0) ;align-items:end}
.row>li{display:flex;align-items:flex-end}.sh{display:block;width:100%;position:relative;border-radius:10px 10px 0 0;text-align:center;padding:0 0 12px;box-shadow:0 4px 0 rgba(90,50,10,.25)}
.sh .aw{display:block;height:34px;border-radius:10px 10px 0 0;background:repeating-linear-gradient(90deg,var(--a) 0 18px,#fff 18px 36px);position:relative;margin:0 -6px}
.sh .aw:after{content:"";position:absolute;left:0;right:0;bottom:-9px;height:10px;background:radial-gradient(circle at 9px 0,var(--a) 8.5px,transparent 9px) 0 0/36px 10px repeat-x;filter:none}
.sh .aw:before{content:"";position:absolute;left:0;right:0;bottom:-9px;height:10px;background:radial-gradient(circle at 27px 0,#fff 8.5px,transparent 9px) 0 0/36px 10px repeat-x}
.sh .sg{display:block;margin:14px 10px 4px;background:#3b2a1d;color:#ffe9b8;font-weight:800;font-size:16px;border-radius:8px;padding:2px 6px;line-height:1.3;box-shadow:inset 0 0 0 2px #7a5a37}
.sh .win{display:block;margin:16px auto 0;width:72px;height:72px;background:#fff7dd;border:4px solid #7a5a37;border-radius:36px 36px 6px 6px;padding-top:7px}
.sh .win img{margin:0 auto}.sh small{display:block;font-size:12.5px;color:#5b4129;margin-top:4px}
.sh:active{transform:translateY(3px)}
.row>li:nth-child(even) .sh{margin-top:18px}
.row>li:nth-child(6n+1) .sh{--a:#e85d4a;background:#ffe2c6}.row>li:nth-child(6n+2) .sh{--a:#2a9d8f;background:#d9f2e6}.row>li:nth-child(6n+3) .sh{--a:#f2a900;background:#fff0c2}.row>li:nth-child(6n+4) .sh{--a:#3d7bd9;background:#dbe8ff}.row>li:nth-child(6n+5) .sh{--a:#c2548f;background:#ffdcec}.row>li:nth-child(6n) .sh{--a:#6b8e23;background:#e8f2cc}
.row>li:first-child,.row>li:last-child{grid-column:1/-1}.row>li:first-child .sh{margin-top:0}.first .win{width:96px;height:96px;border-radius:48px 48px 8px 8px;padding-top:10px}
h2{font-size:19px;margin:26px 4px 6px;color:#7a2e0e}
.wire{position:relative;padding-top:18px;margin-top:6px}.wire:before{content:"";position:absolute;top:8px;left:-12px;right:-12px;height:4px;background:#5b4129;border-radius:2px}
.hang{display:flex;flex-wrap:wrap;gap:22px 10px;margin:0;padding:0;list-style:none}
.hang a{display:flex;align-items:center;gap:6px;position:relative;background:#fff7dd;border:3px solid #7a5a37;border-radius:12px;padding:6px 12px;min-height:48px;font-weight:700;font-size:15px;transform-origin:50% -18px;animation:sw 4s ease-in-out infinite}
.hang li:nth-child(even) a{animation-delay:-2s}
.hang a:before,.hang a:after{content:"";position:absolute;top:-19px;width:3px;height:16px;background:#5b4129}.hang a:before{right:22%}.hang a:after{left:22%}
.hang img{width:26px;height:26px}
.foot{margin-top:30px;text-align:center;font-size:14px;color:#6b4a2b}.foot img{width:64px;height:64px;border-radius:50%;object-fit:cover;object-position:top;margin:0 auto 4px;border:3px solid #fff}
@keyframes bob{50%{transform:translateY(-4px)}}@keyframes sw{50%{transform:rotate(1.5deg)}0%,100%{transform:rotate(-1.5deg)}}'''
flags=''.join('<polygon points="%d,0 %d,0 %d,%d" fill="%s"/>'%(i*40+4,i*40+36,i*40+20,34+(6 if i%2 else 0),c) for i,c in enumerate(['#e85d4a','#f2a900','#2a9d8f','#3d7bd9','#c2548f','#6b8e23','#e85d4a','#f2a900','#2a9d8f','#3d7bd9','#c2548f','#6b8e23']))
bodyC='<main class="st"><div class="zina" aria-hidden="true"><svg viewBox="0 0 480 64" preserveAspectRatio="none"><path d="M0 4 Q240 30 480 4" fill="none" stroke="#5b4129" stroke-width="3"/><g transform="translate(0,8)">'+flags+'</g></svg></div>'
bodyC+='<div class="roof"><img src="/icons/icon-192.png" alt="نبيه الروبوت" width="76" height="76"><div class="bub" id="gr" aria-live="polite">أنا نبيه، وأنا مستنيك!</div></div><h1>حارة عمر ونبيه</h1><p class="sub">كل محل فيه حاجة. ادخل اللي يعجبك.</p><ul class="row">'
for i,(u,t,k,s) in enumerate(MAIN): bodyC+='<li><a class="sh%s" href="%s"><span class="aw"></span><span class="sg">%s</span><span class="win">%s</span><small>%s</small></a></li>'%(' first' if i==0 else '',u,E(t),em(k,52 if i else 44),E(s))
bodyC+='</ul><h2>لافتات المكتبة</h2><div class="wire"><ul class="hang">'+''.join('<li><a href="%s">%s%s</a></li>'%(u,em(k,26),E(t)) for u,t,k in AREAS)+'</ul></div>'
bodyC+='<div class="foot"><img src="/preview/omar.jpg" alt="عمر" width="64" height="64">عمر ونبيه في الحارة. مجاني ومن غير حسابات ولا إعلانات. جميع الحقوق محفوظة.</div></main>'
page('harah','حارتنا | معاينة',cssC,bodyC)
idx='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>معاينات الصفحة الرئيسية</title><style>%s body{background:#fff8e8;color:#22303a;padding:20px;max-width:560px;margin:0 auto;font-size:18px}a.cd{display:block;background:#fff;border-radius:18px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.1);font-weight:700}small{display:block;font-weight:400;color:#5e6b74}</style></head><body><h1>معاينات الصفحة الرئيسية</h1><p>ثلاث أفكار جديدة. الموقع الحالي ما اتغيرش.</p><a class="cd" href="/preview/workshop/">١ ورشة نبيه<small>لوحة تحكم روبوت بأزرار تتضغط</small></a><a class="cd" href="/preview/notebook/">٢ كشكول عمر<small>صفحة كشكول بملصقات وورق ملون</small></a><a class="cd" href="/preview/harah/">٣ حارتنا<small>شارع بمحلات ولافتات وزينة</small></a><p><a href="/">← الموقع الحالي</a></p></body></html>'%BASE
open('site/preview/index.html','w',encoding='utf8').write(idx)
import shutil; shutil.copy('src/photos/omar.jpg','site/preview/omar.jpg')
print('previews ok')
import zipfile
with zipfile.ZipFile('site.zip','w',zipfile.ZIP_DEFLATED) as z:
    for r,_,fs in os.walk('site'):
        for f in fs:
            fp=os.path.join(r,f); z.write(fp,os.path.relpath(fp,'site'))
import countries
import passport
import reviewer
