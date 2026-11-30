# معاينة حزم الدول: /preview/countries/ (noindex، مش في الـsitemap). بيشتغل بعد preview.py
import os,json,html
os.chdir(os.path.dirname(os.path.abspath(__file__)))
E=html.escape
P=json.load(open('packs.json',encoding='utf8'))
_t=open('src/packs.ts',encoding='utf8').read();_a=_t.index('const ALL');_a=_t.index('= ',_a)+2;_b=_t.index(';\nexport const PACK')
_A=json.loads(_t[_a:_b])
for _c in ('sa','ma'): P[_c]=dict(_A[_c],meta=None); P[_c].pop('meta')
P['meta']=json.load(open('packs.json',encoding='utf8'))['meta']
EG={"sa5":{"title":"أرقام الطوارئ في مصر","sub":"١٢٣ و١٨٠ و١٢٢","cards":["الإسعاف: ١٢٣.","المطافي: ١٨٠.","الشرطة: ١٢٢. احفظهم مع رقم أهلك، واتصل بيهم في الطوارئ بس."],"src":{"t":"GOV.UK: Egypt, getting help (الدرس الحالي)","u":"https://www.gov.uk/foreign-travel-advice/egypt/getting-help"}},
"s3":{"title":"حاجة ضايقتني","sub":"قول لحد كبير تثق فيه فوراً","line":"في مصر خط نجدة الطفل ١٦٠٠٠.","src":{"t":"Child Helpline International: Egypt (الدرس الحالي)","u":"https://childhelplineinternational.org/egypt-child-helpline-egypt/"}}}
names={"eg":"مصر","sa":"السعودية","ma":"المغرب"}
ccy={"eg":"جنيه","sa":"ريال","ma":"درهم"}
def link(s): return '<a href="%s" rel="noopener" target="_blank">%s</a>'%(E(s["u"]),E(s["t"])) if s else ''
def card(cc,k,d):
    h='<article class="L"><h3>%s</h3><p class="s">%s</p>'%(E(d["title"]),E(d.get("sub","")))
    if "cards" in d: h+='<ul>'+''.join('<li>%s</li>'%E(c) for c in d["cards"])+'</ul>'
    if "line" in d: h+='<p>%s</p>'%E(d["line"])
    if "q" in d: h+='<p class="q">سؤال: %s</p><p class="o">%s</p>'%(E(d["q"]),' | '.join(E(o) for o in d["opts"]))
    h+='<p class="src">المصدر: %s</p>'%link(d.get("src"))
    if d.get("src2"): h+='<p class="src">مصدر تاني: %s</p>'%link(d["src2"])
    if d.get("warn"): h+='<p class="warn">تنبيه للمراجعة: %s</p>'%E(d["warn"])
    return h+'</article>'
sec=''
for cc in ["eg","sa","ma"]:
    d=EG if cc=="eg" else P[cc]
    inner=''.join(card(cc,k,v) for k,v in d.items() if True)
    if cc!="eg":
        m=P["meta"][cc]; inner+='<article class="L"><h3>العملة في دروس الفلوس والقصص</h3><p>الدروس هتقول «%s» بدل «جنيه».</p><p class="src">المصدر: %s</p></article>'%(m["ccy"],link(m["ccy_src"]))
    else: inner+='<article class="L"><h3>العملة</h3><p>«جنيه» زي ما هي دلوقتي.</p></article>'
    sec+='<section class="P" id="p-%s" hidden aria-label="%s">%s</section>'%(cc,names[cc],inner)
css='''@font-face{font-family:"Baloo Bhaijaan 2";font-display:swap;font-weight:400 800;src:url(/fonts/baloo-bhaijaan-2-arabic-wght-normal.woff2) format("woff2")}
*{box-sizing:border-box}body{margin:0;font-family:"Baloo Bhaijaan 2",system-ui,Tahoma,sans-serif;line-height:1.55;background:#12303a;color:#eafcff}
.w{max-width:560px;margin:0 auto;padding:14px 14px 40px}h1{font-size:24px;margin:8px 0}.n{background:#071a20;border:2px solid #2c6a79;border-radius:16px;padding:10px 14px;font-size:14px}
.ch{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0}.ch button{font:inherit;font-weight:800;font-size:18px;min-height:64px;border-radius:18px;border:3px solid #2c6a79;background:#0b222a;color:#eafcff;cursor:pointer}
.ch button[aria-pressed=true]{background:#ffd54a;color:#12303a;border-color:#ffd54a}button:focus-visible,a:focus-visible{outline:4px solid #7cffcb;outline-offset:3px}
.L{background:#fff;color:#12303a;border-radius:18px;padding:12px 16px;margin:12px 0}.L h3{margin:0;font-size:19px}.s{margin:0 0 4px;color:#4b5a63;font-size:14px}.L ul{padding-inline-start:20px;margin:6px 0}
.q{font-weight:700;margin:6px 0 0}.o{margin:0;color:#1c6f7a}.src{font-size:13px;color:#4b5a63;margin:6px 0 0;word-break:break-word}.src a{color:#1c6f7a;text-decoration:underline}.warn{background:#fff3cd;border-radius:10px;padding:8px;font-size:13px}
footer{margin-top:24px;font-size:13px;text-align:center;color:#9fd9e6}'''
js='''(function(){var K="omar-country",A=["eg","sa","ma"],c="eg";try{var v=localStorage.getItem(K);if(A.indexOf(v)>-1)c=v}catch(e){}
function show(x){c=x;try{localStorage.setItem(K,x)}catch(e){}A.forEach(function(a){document.getElementById("p-"+a).hidden=a!==x;document.getElementById("b-"+a).setAttribute("aria-pressed",a===x)})}
A.forEach(function(a){document.getElementById("b-"+a).onclick=function(){show(a)}});show(c)})()'''
html_='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#12303a"><title>حزم الدول | معاينة</title><style>%s</style></head><body><main class="w"><h1>إنت فين؟ اختار بلدك</h1><p class="n">معاينة فقط. الدروس تفضل بالعربي المصري. الاختيار بيتحفظ على جهازك بس، من غير حسابات ولا تتبع، والافتراضي مصر. تحت ده الأجزاء اللي بتتغير في كل بلد.</p><div class="ch" role="group" aria-label="البلد">%s</div>%s<footer>جميع الحقوق محفوظة.</footer></main><script>%s</script></body></html>'%(css,''.join('<button type="button" id="b-%s" aria-pressed="false">%s</button>'%(k,names[k]) for k in names),sec,js)
os.makedirs('site/preview/countries',exist_ok=True);open('site/preview/countries/index.html','w',encoding='utf8').write(html_)
