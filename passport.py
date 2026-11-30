# معاينة جواز سفر نبيه: /preview/passport/ (noindex). بيشتغل بعد preview.py
import os,json,html
os.chdir(os.path.dirname(os.path.abspath(__file__)))
E=html.escape
S=[
{"id":"eg","name":"مصر","col":"#ffd54a","art":'<path d="M10 70 L50 18 L90 70Z" fill="#e8b23a" stroke="#12303a" stroke-width="4" stroke-linejoin="round"/><path d="M50 18 L50 70" stroke="#12303a" stroke-width="3"/><path d="M60 70 L82 38 L104 70Z" fill="#f2c55c" stroke="#12303a" stroke-width="4" stroke-linejoin="round" transform="translate(-4 0)"/><circle cx="84" cy="16" r="8" fill="#ff9f80" stroke="#12303a" stroke-width="3"/>',
 "fact":"الأهرامات في سلسلة مواقع من الجيزة لدهشور. مدينة منف كانت عاصمة الدولة القديمة في مصر، وفيها مقابر ومعابد وأهرامات.","q":"منف كانت إيه في الدولة القديمة؟","o":["عاصمة","مطار","ميناء"],"a":0,
 "src":{"t":"UNESCO: Memphis and its Necropolis, the Pyramid Fields from Giza to Dahshur","u":"https://whc.unesco.org/en/list/86"}},
{"id":"sa","name":"السعودية","col":"#7cffcb","art":'<path d="M14 72 V34 Q14 22 28 22 H44 Q58 22 58 34 V72Z" fill="#d9a066" stroke="#12303a" stroke-width="4" stroke-linejoin="round"/><path d="M26 72 V52 H46 V72" fill="#8a5a2b" stroke="#12303a" stroke-width="3"/><path d="M70 72 V40 M70 40 Q58 36 54 28 M70 40 Q82 36 88 28 M70 40 Q60 44 56 52 M70 40 Q80 44 86 52" stroke="#2f8f5b" stroke-width="5" fill="none" stroke-linecap="round"/>',
 "fact":"الحِجر (مدائن صالح) هو أول موقع سعودي يتسجل في قايمة التراث العالمي. فيه ١١١ مقبرة ضخمة منحوتة، منها ٩٤ واجهاتها مزخرفة.","q":"كام مقبرة ضخمة في الحِجر؟","o":["١١١","١١","١٠٠٠"],"a":0,
 "src":{"t":"UNESCO: Hegra Archaeological Site","u":"https://whc.unesco.org/en/list/1293"}},
{"id":"ma","name":"المغرب","col":"#ff9f80","art":'<path d="M12 72 V32 H24 V22 H36 V32 H48 V22 H60 V32 H72 V22 H84 V32 H96 V72Z" fill="#d98a5a" stroke="#12303a" stroke-width="4" stroke-linejoin="round"/><path d="M42 72 V54 Q54 40 66 54 V72" fill="#12303a"/><circle cx="24" cy="46" r="3" fill="#12303a"/><circle cx="84" cy="46" r="3" fill="#12303a"/>',
 "fact":"قصر آيت بن حدو في إقليم ورزازات بجنوب المغرب. بيوته من الطين، ومحاطة بأسوار عالية وأبراج في الأركان.","q":"بيوت قصر آيت بن حدو مبنية من إيه؟","o":["الطين","الزجاج","الحديد"],"a":0,
 "src":{"t":"UNESCO: Ksar of Ait-Ben-Haddou","u":"https://whc.unesco.org/en/list/444"}}]
J=json.dumps([{k:s[k] for k in("id","name","fact","q","o","a")} for s in S],ensure_ascii=False)
cards=''
for s in S:
    cards+='<section class="st" id="s-%s" aria-label="%s"><button type="button" class="stamp" id="b-%s" data-id="%s"><svg viewBox="0 0 108 84" width="108" height="84" aria-hidden="true">%s</svg><b>%s</b><span class="lk">اضغط وافتح</span></button><div class="dt" id="d-%s" hidden><p class="hi">مرحبا من %s!</p><p>%s</p><p class="q">%s</p><div class="op" id="o-%s"></div><p class="rs" id="r-%s" aria-live="polite"></p><p class="src">المصدر: <a href="%s" target="_blank" rel="noopener">%s</a></p></div></section>'%(s["id"],s["name"],s["id"],s["id"],s["art"],s["name"],s["id"],s["name"],E(s["fact"]),E(s["q"]),s["id"],s["id"],E(s["src"]["u"]),E(s["src"]["t"]))
css='''@font-face{font-family:"Baloo Bhaijaan 2";font-display:swap;font-weight:400 800;src:url(/fonts/baloo-bhaijaan-2-arabic-wght-normal.woff2) format("woff2")}
*{box-sizing:border-box}body{margin:0;font-family:"Baloo Bhaijaan 2",system-ui,Tahoma,sans-serif;line-height:1.5;background:#12303a;color:#eafcff}
.w{max-width:560px;margin:0 auto;padding:14px 14px 40px}h1{font-size:26px;margin:8px 0}.n{background:#071a20;border:2px solid #2c6a79;border-radius:16px;padding:10px 14px;font-size:14px}
.bk{background:#f6efe0;color:#12303a;border-radius:20px;padding:14px;margin:16px 0;border:4px solid #c8bda5}.bk h2{margin:0 0 8px;font-size:18px}
.sl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.sl i{aspect-ratio:1;border:3px dashed #b3a78d;border-radius:14px;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;font-size:13px;text-align:center;color:#8a7f69}
.sl i.on{border:3px solid #12303a;color:#12303a;transform:rotate(var(--t))}
.st{margin:14px 0}.stamp{width:100%;font:inherit;display:flex;align-items:center;gap:14px;border:3px solid #2c6a79;background:#0b222a;color:#eafcff;border-radius:20px;padding:10px 14px;min-height:96px;cursor:pointer;text-align:start}
.stamp b{font-size:22px}.stamp .lk{margin-inline-start:auto;font-size:13px;color:#9fd9e6}.stamp.done{background:#ffd54a;color:#12303a;border-color:#ffd54a}.stamp.done .lk{color:#12303a}
.dt{background:#fff;color:#12303a;border-radius:18px;padding:12px 16px;margin-top:8px}.hi{font-size:22px;font-weight:800;margin:0}.q{font-weight:700}
.op{display:flex;gap:8px;flex-wrap:wrap}.op button{font:inherit;font-weight:700;font-size:17px;min-height:48px;min-width:80px;border-radius:14px;border:3px solid #1c6f7a;background:#eef3f4;cursor:pointer}
.rs{font-weight:800;min-height:24px}.src{font-size:13px;color:#4b5a63;word-break:break-word}.src a{color:#1c6f7a;text-decoration:underline}
.rb{font:inherit;background:none;border:0;color:#9fd9e6;text-decoration:underline;min-height:44px;cursor:pointer}
button:focus-visible,a:focus-visible{outline:4px solid #7cffcb;outline-offset:3px}footer{margin-top:20px;font-size:13px;text-align:center;color:#9fd9e6}'''
js='''(function(){var D=%s,K="omar-passport",got={};try{got=JSON.parse(localStorage.getItem(K)||"{}")||{}}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(got))}catch(e){}}
function draw(){var h="",n=0;D.forEach(function(s,i){var on=got[s.id];if(on)n++;h+='<i class="'+(on?"on":"")+'" style="--t:'+((i%%3-1)*4)+'deg">'+(on?s.name+"<br>مرحبا ✔":"؟")+"</i>"});document.getElementById("sl").innerHTML=h;document.getElementById("cnt").textContent=n+" من "+D.length;D.forEach(function(s){var b=document.getElementById("b-"+s.id);b.className="stamp"+(got[s.id]?" done":"");b.querySelector(".lk").textContent=got[s.id]?"اتختم ✔":"اضغط وافتح"})}
D.forEach(function(s){var b=document.getElementById("b-"+s.id),d=document.getElementById("d-"+s.id),o=document.getElementById("o-"+s.id),r=document.getElementById("r-"+s.id);
s.o.forEach(function(t,i){var x=document.createElement("button");x.type="button";x.textContent=t;x.onclick=function(){if(i===s.a){got[s.id]=1;save();r.textContent="صح! خدت ختم "+s.name+" وكلمة «مرحبا».";draw()}else r.textContent="جرّب تاني."};o.appendChild(x)});
b.onclick=function(){d.hidden=!d.hidden;b.setAttribute("aria-expanded",!d.hidden)}});
document.getElementById("rs").onclick=function(){got={};save();draw();D.forEach(function(s){document.getElementById("r-"+s.id).textContent=""})};draw()})()'''%J
page='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#12303a"><title>جواز سفر نبيه | معاينة</title><style>%s</style></head><body><main class="w"><h1>جواز سفر نبيه</h1><p class="n">معاينة فقط. عمر ونبيه بيزوروا بلاد. افتح كل بلد، اقرا المعلومة وجاوب، وخد ختم وكلمة «مرحبا». الأختام بتتحفظ على جهازك بس، من غير حسابات ولا تتبع، وبتشتغل من غير نت. الرسومات أصلية.</p><div class="bk"><h2>الجواز: <span id="cnt">0 من 3</span></h2><div class="sl" id="sl"></div></div>%s<button type="button" class="rb" id="rs">امسح الأختام وابدأ من الأول</button><footer>جميع الحقوق محفوظة.</footer></main><script>%s</script></body></html>'%(css,cards,js)
os.makedirs('site/preview/passport',exist_ok=True);open('site/preview/passport/index.html','w',encoding='utf8').write(page)
