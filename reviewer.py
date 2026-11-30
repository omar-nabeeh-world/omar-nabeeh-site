# ورقة مراجعة لقارئ من السعودية أو المغرب: /preview/review/ (noindex). بتتولد من src/packs.ts مباشرة.
import os,json,html,re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
E=html.escape
s=open('src/packs.ts',encoding='utf8').read()
a=s.index("= {\n \"sa\"")+2 if "= {\n \"sa\"" in s else None
a=s.index("const ALL")
a=s.index("= ",a)+2; b=s.index(";\nexport const PACK")
ALL=json.loads(s[a:b])
X={
("sa","sa5"):[("المنصة الوطنية: أرقام الطوارئ","https://my.gov.sa/ar/emergency-contact"),("وزارة الداخلية السعودية","https://www.moi.gov.sa/"),("عكاظ، نقلاً عن وزارة الداخلية: ٩١١ في مكة والمدينة والرياض والشرقية، و٩٩٩ لباقي المناطق","https://www.okaz.com.sa/local/na/2274180")],
("sa","s3"):[("هيئة الاتصالات: الخطة الوطنية للترقيم","https://www.cst.gov.sa/about/Numbering"),("Child Helpline International: خط ١١٦١١١ (ساعات العمل)","https://childhelplineinternational.org/saudi-arabia-saudi-child-helpline-116111/")],
("ma","sa5"):[("الخارجية الفرنسية: أرقام مفيدة","https://www.diplomatie.gouv.fr/fr/information-par-pays/maroc/conseils-aux-voyageurs-contacts-utiles"),("السفارة الفرنسية في المغرب: حالات الطوارئ","https://ma.diplomatie.gouv.fr/ar/urgence"),("السفارة الألمانية في الرباط: أرقام الطوارئ","https://rabat.diplo.de/ma-de/ueber-uns/notfallnummern-seite-150727-1754186"),("المجلس الاقتصادي والاجتماعي والبيئي (CESE): ١٥ و١٤١","https://www.cese.ma/media/2024/06/ASA-C3-092022-68-7254bis-fr.pdf")],
("ma","s3"):[("المرصد الوطني لحقوق الطفل (ONDE): ٢٥١١","https://2511.ma/")],
}
CUR={"sa":("ريال","SAMA: Saudi Arabian Monetary Law","https://www.rulebook.sama.gov.sa/en/saudi-arabian-monetary-law"),"ma":("درهم","Bank Al-Maghrib: Espace enfants","https://www.bkam.ma/pedagogique/Espace-enfants/Fiches-d-information2/Fiches-d-information")}
names={"sa":"السعودية","ma":"المغرب"}
def L(t,u): return '<a href="%s" target="_blank" rel="noopener">%s</a>'%(E(u),E(t))
rows=[];n=0
def row(cc,title,txt,srcs):
    global n;n+=1;k="r%d"%n
    rows.append('<li class="r" data-k="%s"><p class="t">%s</p><p class="s">المصادر: %s</p><div class="c"><label><input type="radio" name="%s" value="ok"> صح</label><label><input type="radio" name="%s" value="fix"> محتاج تعديل</label><input type="text" class="nt" placeholder="ملاحظة (اختياري)" aria-label="ملاحظة"></div></li>'%(k,E(txt),' · '.join(L(*x) for x in srcs),k,k))
html_=''
for cc in ("sa","ma"):
    html_+='<h2>%s</h2>'%names[cc];rows=[]
    for k,d in ALL[cc].items():
        srcs=[]
        if d.get("src"): srcs.append((d["src"]["t"],d["src"]["u"]))
        for x in X.get((cc,k),[]):
            if x[1] not in [y[1] for y in srcs]: srcs.append(x)
        html_+='<h3>%s</h3>'%E(d["title"]);rows=[]
        for c in d.get("cards",[]): row(cc,d["title"],c,srcs)
        if d.get("q"): row(cc,d["title"],"سؤال: %s الجواب: %s. %s"%(d["q"],d["opts"][d["a"]],d["why"]),srcs)
        html_+='<ul>'+''.join(rows)+'</ul>'
    rows=[];c=CUR[cc]
    row(cc,"العملة","في دروس الفلوس والقصة بنكتب «%s» بدل «جنيه»."%c[0],[(c[1],c[2])])
    html_+='<h3>العملة</h3><ul>'+''.join(rows)+'</ul>'
rows=[]
for t,u,tt in [("الحِجر (مدائن صالح): أول موقع سعودي في قايمة التراث العالمي، فيه ١١١ مقبرة منحوتة، منها ٩٤ واجهاتها مزخرفة.","https://whc.unesco.org/en/list/1293","UNESCO: Hegra"),("قصر آيت بن حدو في إقليم ورزازات: بيوت من الطين محاطة بأسوار عالية وأبراج في الأركان.","https://whc.unesco.org/en/list/444","UNESCO: Ait-Ben-Haddou")]:
    row("pp","جواز",t,[(tt,u)])
html_+='<h2>جواز سفر نبيه (محطتا السعودية والمغرب)</h2><ul>'+''.join(rows)+'</ul>'
css='''@font-face{font-family:"Baloo Bhaijaan 2";font-display:swap;font-weight:400 800;src:url(/fonts/baloo-bhaijaan-2-arabic-wght-normal.woff2) format("woff2")}
*{box-sizing:border-box}body{margin:0;font-family:"Baloo Bhaijaan 2",system-ui,Tahoma,sans-serif;line-height:1.55;background:#fffaf0;color:#2a2230}
.w{max-width:760px;margin:0 auto;padding:14px 14px 60px}h1{font-size:26px;margin:8px 0}h2{font-size:22px;margin:28px 0 4px;border-bottom:3px solid #ffd54a}h3{font-size:18px;margin:16px 0 4px}
.n{background:#fff;border:2px solid #e5ddd0;border-radius:14px;padding:10px 14px;font-size:15px}ul{list-style:none;padding:0;margin:0}
.r{background:#fff;border:2px solid #e5ddd0;border-radius:14px;padding:10px 14px;margin:8px 0}.r.ok{border-color:#2f8f5b;background:#f1fbf5}.r.fix{border-color:#d9822b;background:#fff6ea}
.t{margin:0;font-size:17px}.s{margin:4px 0;font-size:13px;color:#6b6275;word-break:break-word}.s a{color:#1c6f7a;text-decoration:underline}
.c{display:flex;flex-wrap:wrap;gap:12px;align-items:center}.c label{font-weight:700;min-height:44px;display:flex;align-items:center;gap:6px}.c input[type=radio]{width:22px;height:22px}
.nt{flex:1;min-width:160px;font:inherit;min-height:44px;border:2px solid #e5ddd0;border-radius:10px;padding:4px 10px}
.bar{position:sticky;top:0;background:#fffaf0;padding:8px 0;z-index:2;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
button{font:inherit;font-weight:800;min-height:44px;border-radius:12px;border:3px solid #1c6f7a;background:#eef3f4;padding:0 14px;cursor:pointer}
a:focus-visible,button:focus-visible,input:focus-visible{outline:4px solid #1c6f7a;outline-offset:2px}'''
js='''(function(){var K="omar-review",d={};try{d=JSON.parse(localStorage.getItem(K)||"{}")||{}}catch(e){}
var rs=[].slice.call(document.querySelectorAll(".r"));function save(){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
function cnt(){var o=0,f=0;rs.forEach(function(r){var v=(d[r.dataset.k]||{}).v;if(v==="ok")o++;if(v==="fix")f++});document.getElementById("cn").textContent="صح: "+o+" · تعديل: "+f+" · لسه: "+(rs.length-o-f)}
rs.forEach(function(r){var k=r.dataset.k,x=d[k]||{};var ra=r.querySelectorAll("input[type=radio]"),nt=r.querySelector(".nt");
ra.forEach(function(i){if(x.v===i.value)i.checked=true;i.onchange=function(){d[k]=d[k]||{};d[k].v=i.value;r.className="r "+i.value;save();cnt()}});if(x.v)r.className="r "+x.v;nt.value=x.n||"";nt.oninput=function(){d[k]=d[k]||{};d[k].n=nt.value;save()}});
document.getElementById("cp").onclick=function(){var t=rs.map(function(r,i){var x=d[r.dataset.k]||{};return (i+1)+". "+(x.v==="ok"?"صح":x.v==="fix"?"محتاج تعديل":"لم يُراجع")+" | "+r.querySelector(".t").textContent+(x.n?" | ملاحظة: "+x.n:"")}).join("\\n");var b=document.getElementById("o");b.value=t;b.hidden=false;b.select();try{document.execCommand("copy")}catch(e){}};
cnt()})()'''
page='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#fffaf0"><title>ورقة مراجعة حزم الدول</title><style>%s</style></head><body><main class="w"><h1>ورقة مراجعة حزم السعودية والمغرب</h1><p class="n">الدروس مكتوبة بالعربي المصري عن قصد، والمطلوب مراجعة <b>المعلومة</b>: صح ولا غلط، وهل الصياغة مناسبة لطفل في بلدك. قدّام كل جملة مصدرها. اختيارك وملاحظاتك بتتحفظ على جهازك بس، من غير تتبع. بعد المراجعة اضغط «انسخ الملاحظات» وابعتها لصاحب الموقع.</p><div class="bar"><button type="button" id="cp">انسخ الملاحظات</button><span id="cn"></span></div><textarea id="o" hidden rows="10" style="width:100%%;font:inherit" aria-label="الملاحظات"></textarea>%s<p class="n">جميع الحقوق محفوظة.</p></main><script>%s</script></body></html>'%(css,html_,js)
os.makedirs('site/preview/review',exist_ok=True);open('site/preview/review/index.html','w',encoding='utf8').write(page);print(n,'rows')
