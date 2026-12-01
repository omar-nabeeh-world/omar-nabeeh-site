import re,os,shutil,zipfile
B='https://omar-nabeeh.pages.dev'
base=open('single/index.html',encoding='utf8').read()
P={
'':('تعليم البرمجة للأطفال بالعربي مجانا | ألعاب ذكاء وقصص | عمر ونبيه','تعليم البرمجة للأطفال بالعربي مجانا: ألعاب ذكاء تعليمية للأطفال أونلاين، وقصص تفاعلية، وبايثون للمبتدئين مع عمر ونبيه. من غير حسابات ولا بيانات.','عالم عمر ونبيه','عمر وصاحبه الروبوت نبيه بيعلموا الأطفال الكود والتفكير بالألعاب والقصص والألغاز. كل حاجة مجانية ومن غير حسابات.'),
'game':('تعليم بايثون للأطفال بالعربي من الصفر | مغامرة بايثون | عمر ونبيه','تعليم بايثون للأطفال من الصفر: لعبة مغامرة على خريطة من ٦ مراحل مع عمر ونبيه. تعلم البرمجة للمبتدئين بالعربي المصري، مجانا وأونلاين.','مغامرة بايثون','خريطة مغامرة من ٦ مراحل بتعلم الطفل أساسيات بايثون خطوة خطوة مع نبيه.'),
'stories':('قصص تفاعلية للأطفال بالعربي | عمر ونبيه','قصص تفاعلية بالعربي المصري الطفل بيختار فيها وبيتعلم قيمة وفكرة في كل قصة.','قصص تفاعلية','قصص قصيرة الطفل بيختار فيها مسار الحكاية، وكل قصة ليها هدف تعليمي.'),
'puzzles':('ألعاب ذكاء للأطفال أونلاين | ألغاز وذاكرة وفروقات | عمر ونبيه','١٠ ألعاب ذكاء تعليمية للأطفال أونلاين: ألغاز، ذاكرة، لقط الفروقات، كروت كود، الفلوس والفكّة. بالعربي، مجانا ومن غير تسجيل.','ألغاز وألعاب','ألغاز منطق وألعاب ذاكرة بتنمي التفكير والتركيز.'),
'makers':('تعليم الروبوت للأطفال: دوايِر ومشاريع من البيت | عمر ونبيه','تعليم الروبوت والدوايِر الكهربا للأطفال: دوايِر تفاعلية، وبرمجة روبوت في شبكة، ومشاريع علمية من البيت من غير شراء أي حاجة.','عالم الصنّاع','الميكاترونيكس يعني ميكانيكا وكهربا وكود: كمّل الدايرة، برمج نبيه للنجمة، ومشاريع من البيت.'),
'videos':('فيديوهات عمر ونبيه | قناة يوتيوب','حلقات عمر وصاحبه الروبوت نبيه على يوتيوب: if/else وinput وlist بالعربي المصري.','فيديوهات عمر ونبيه','حلقات قناة عمر وصاحبه الروبوت نبيه على يوتيوب.'),
'parents':('ركن الأهل: أدوات مجانية للأطفال حسب السن | عمر ونبيه','ترشيحات أدوات تعلم مجانية للأطفال حسب السن بمصادرها الرسمية، ونصايح ٦٠ ثانية للأهل.','ركن الأهل','أدوات مجانية حسب السن (٦-٨، ٩-١١، ١٢-١٤) بمعايير معلنة ومصادر رسمية، من غير بيع ولا عمولات.'),
'library':('مكتبة عمر ونبيه: دروس أمان وأخلاق وطبيعة للأطفال','مكتبة دروس قصيرة للأطفال بالعربي المصري: أمان النت، أخلاق وقيم، وعجائب الطبيعة بمصادر موثوقة.','المكتبة','دروس قصيرة ومعلومات متحقق منها في أمان النت والأخلاق والطبيعة.'),
'safety':('أمان النت والسوشيال للأطفال | عمر ونبيه','دروس قصيرة لحماية الأطفال على الإنترنت والسوشيال ميديا، مبنية على إرشادات اليونيسف.','أمان النت والسوشيال','بصمتك الرقمية، المعلومات السرية، ولو حاجة ضايقتك، وخصوصية الناس، والإعلانات.'),
'values':('دروس أخلاق وقيم للأطفال | عمر ونبيه','مواقف قصيرة عن الصدق والأمانة والرفق بالناس والشكر للنقاش بين الطفل والأهل.','أخلاق وقيم','مواقف قصيرة نفكر فيها سوا: الصدق والأمانة والرفق والشكر.'),
'mech':('ميكاترونيكس للأطفال: حساسات ومحركات وروبوتات | عمر ونبيه','دروس مبسطة بالعربي المصري عن الميكاترونيكس: حساسات ومحركات وسيرفو وPWM وسنسور المسافة، كل درس بمصدره.','ميكاترونيكس','١٢ درس عن الحساسات والمحركات والتحكم، بمصادر موثوقة.'),
'shop':('إزاي تشتري صح: نصايح شراء للأطفال | عمر ونبيه','نصايح بسيطة بالعربي المصري لاختيار عجلة وسماعة ولعبة وهدوم وشنطة وتابلت ونضارة، كل نصيحة بمصدرها.','إزاي تشتري صح','نصايح شراء للأطفال بمصادر رسمية.'),
'feel':('مشاعري: نتعرف على مشاعرنا ونهدى | عمر ونبيه','دروس قصيرة للأطفال بالعربي المصري: نسمّي مشاعرنا، وتمارين تنفس تهدّينا، وإمتى نطلب مساعدة. من مصادر رسمية.','مشاعري','نتعرف على مشاعرنا، ونتعلم نهدى، ونعرف نطلب مساعدة.'),
'body':('جسمي وصحتي: نوم ونظافة وأكل صحي للأطفال | عمر ونبيه','عادات صحية للأطفال بالعربي المصري: النوم، والشاشات قبل النوم، وغسيل الإيدين، والسنان، والمية. كل درس بمصدره.','جسمي وصحتي','عادات صغيرة كل يوم بتخلّي جسمك قوي ومخك صاحي.'),
'friends':('صحابي والناس: صداقة وتعامل وحل خلافات | عمر ونبيه','دروس للأطفال بالعربي المصري عن تكوين الصحاب، والاستماع، وقول لأ، وحل الخلاف، والوقوف ضد التنمر.','صحابي والناس','نكوّن صحاب، ونسمع بعض، ونحل خلافاتنا، ونقف جنب بعض.'),
'safe':('السلامة في البيت والشارع للأطفال | عمر ونبيه','تعدية الشارع، وحزام العربية، والتصرف في الحريقة، وأرقام الطوارئ في مصر، للأطفال بالعربي المصري بمصادر رسمية.','السلامة في البيت والشارع','عادات صغيرة بتحميك في الشارع والعربية والبيت.'),
'create':('صنّاع المحتوى: إزاي تعمل فيديو وجرافيك ومونتاج | عمر ونبيه','إزاي تبقى صانع محتوى بأمان: سن يوتيوب، والخصوصية، وخطة الفيديو، والنور والصوت، والمونتاج، والموسيقى المسموحة، والجرافيك.','صنّاع المحتوى','إزاي تعمل فيديو وجرافيك بنفسك، بأمان وصدق.'),
'sport':('عالم الرياضة للأطفال: قوانين وتاريخ ونجوم | عمر ونبيه','قوانين كرة القدم والسلة والتنس والاسكواش وتاريخها وأهم نجومها بالعربي المصري، كل معلومة بمصدرها.','عالم الرياضة','دروس عن قوانين الرياضات وتاريخها ونجومها، بمصادر رسمية.'),
'nature':('عجائب الطبيعة: معلومات غريبة عن الحيوانات والنباتات | عمر ونبيه','معلومات غير تقليدية عن الحيوانات والنباتات والطيور والأماكن، كل معلومة معاها مصدرها.','عجائب الطبيعة','الأخطبوط وقلوبه التلاتة، وطائر يطير ١١ يوم، ونبات يصطاد، ووادي الحيتان في مصر.'),
'week':('تقرير الأسبوع للأهل | عمر ونبيه','ملخص أسبوعي لأهل الطفل: اتعلم إيه، وأسئلة للحوار على العشا، وتحديات في البيت. كله على الجهاز من غير حسابات.','تقرير الأسبوع للأهل','ملخص أسبوعي وأسئلة للحوار وتحديات في البيت.'),
'album':('ألبوم ملصقاتي | عمر ونبيه','كل درس بتخلّصه صح بيديك ملصق في ألبومك، وكل يوم فيه ملصق مفاجأة.','ألبوم ملصقاتي','اجمع ملصقات الدروس وملصق المفاجأة اليومي.'),
}
NAV=[('','الرئيسية'),('game','بايثون'),('stories','قصص'),('puzzles','ألعاب'),('makers','الصنّاع'),('library','المكتبة'),('videos','فيديوهات'),('parents','للأهل')]
shutil.rmtree('site',ignore_errors=True);os.makedirs('site');shutil.copy('dist/main.js','site/main.js')
for k,(t,d,h,txt) in P.items():
    u=B+'/'+(k+'/' if k else '')
    h2=re.sub(r'<title>.*?</title>','<title>'+t+'</title>',base,count=1)
    h2=re.sub(r'<meta name="description" content=".*?">','<meta name="description" content="'+d+'"><link rel="canonical" href="'+u+'"><meta name="robots" content="index,follow">',h2,count=1)
    h2=re.sub(r'<meta property="og:title" content=".*?"><meta property="og:description" content=".*?">','<meta property="og:title" content="'+t+'"><meta property="og:description" content="'+d+'"><meta property="og:type" content="website"><meta property="og:locale" content="ar_EG"><meta property="og:url" content="'+u+'">',h2,count=1)
    nav=''.join('<a href="/%s">%s</a> '%((x+'/' if x else ''),n) for x,n in NAV)
    fb='<div id="root"><main style="padding:24px;font-family:sans-serif"><h1>'+h+'</h1><p>'+txt+'</p><nav>'+nav+'</nav></main></div>'
    assert '<div id="root"></div>' in h2
    h2=h2.replace('<div id="root"></div>',fb,1)
    d_='site/'+k; os.makedirs(d_,exist_ok=True); open(d_+'/index.html','w',encoding='utf8').write(h2)

LP={
'en':('en_US','Omar & Nabeeh World | Games, stories and code for kids','Free games, stories, puzzles and short lessons for kids with Omar and the robot Nabeeh. No accounts, no personal data.','Library: mechatronics for kids','Short lessons for kids on mechatronics: sensors, motors, servos, PWM and distance sensors. Each lesson links its source.','Library | Omar & Nabeeh','Short lessons with facts checked against sources.'),
'de':('de_DE','Omar & Nabeeh Welt | Spiele, Geschichten und Code für Kinder','Kostenlose Spiele, Geschichten, Rätsel und kurze Lektionen für Kinder mit Omar und dem Roboter Nabeeh. Ohne Konto, ohne persönliche Daten.','Mechatronik für Kinder','Kurze Lektionen für Kinder über Mechatronik: Sensoren, Motoren, Servos, PWM und Abstandssensoren. Jede Lektion nennt ihre Quelle.','Bibliothek | Omar & Nabeeh','Kurze Lektionen mit geprüften Fakten.'),
'fr':('fr_FR','Le monde d\'Omar et Nabeeh | Jeux, histoires et code pour enfants','Jeux, histoires, énigmes et courtes leçons gratuits pour enfants avec Omar et le robot Nabeeh. Sans compte, sans données personnelles.','Mécatronique pour les enfants','Courtes leçons pour enfants sur la mécatronique : capteurs, moteurs, servomoteurs, PWM et capteurs de distance. Chaque leçon cite sa source.','Bibliothèque | Omar et Nabeeh','Courtes leçons et faits vérifiés.'),
'it':('it_IT','Il mondo di Omar e Nabeeh | Giochi, storie e codice per bambini','Giochi, storie, enigmi e brevi lezioni gratuiti per bambini con Omar e il robot Nabeeh. Senza account e senza dati personali.','Meccatronica per bambini','Brevi lezioni per bambini sulla meccatronica: sensori, motori, servo, PWM e sensori di distanza. Ogni lezione indica la sua fonte.','Biblioteca | Omar e Nabeeh','Brevi lezioni e fatti verificati.'),
'es':('es_ES','El mundo de Omar y Nabeeh | Juegos, historias y código para niños','Juegos, historias, acertijos y lecciones cortas gratis para niños con Omar y el robot Nabeeh. Sin cuentas ni datos personales.','Mecatrónica para niños','Lecciones cortas para niños sobre mecatrónica: sensores, motores, servos, PWM y sensores de distancia. Cada lección indica su fuente.','Biblioteca | Omar y Nabeeh','Lecciones cortas y datos comprobados.'),
}
LK=['','library','mech']
def alts(k):
    s='<link rel="alternate" hreflang="ar" href="%s/%s">'%(B,(k+'/' if k else ''))
    for l in LP: s+='<link rel="alternate" hreflang="%s" href="%s/%s/%s">'%(l,B,l,(k+'/' if k else ''))
    return s+'<link rel="alternate" hreflang="x-default" href="%s/%s">'%(B,(k+'/' if k else ''))
for k in LK:
    f='site/'+k+'/index.html' if k else 'site/index.html'
    s=open(f,encoding='utf8').read().replace('</head>',alts(k)+'</head>',1); open(f,'w',encoding='utf8').write(s)
for l,(loc,t0,d0,tm,dm,tl,dl) in LP.items():
    for k in LK:
        t,d=(t0,d0) if k=='' else (tl,dl) if k=='library' else (tm+' | Omar & Nabeeh',dm)
        u=B+'/'+l+'/'+(k+'/' if k else '')
        h2=re.sub(r'<title>.*?</title>','<title>'+t+'</title>',base,count=1)
        h2=h2.replace('<html lang="ar" dir="rtl">','<html lang="%s" dir="ltr">'%l,1)
        h2=re.sub(r'<meta name="description" content=".*?">','<meta name="description" content="'+d+'"><link rel="canonical" href="'+u+'"><meta name="robots" content="index,follow">'+alts(k),h2,count=1)
        h2=re.sub(r'<meta property="og:title" content=".*?"><meta property="og:description" content=".*?">','<meta property="og:title" content="'+t+'"><meta property="og:description" content="'+d+'"><meta property="og:type" content="website"><meta property="og:locale" content="'+loc+'">',h2,count=1)
        h2=h2.replace('<div id="root"></div>','<div id="root"><main style="padding:24px;font-family:sans-serif"><h1>'+t+'</h1><p>'+d+'</p></main></div>',1)
        os.makedirs('site/'+l+'/'+k,exist_ok=True); open('site/'+l+'/'+(k+'/' if k else '')+'index.html','w',encoding='utf8').write(h2)
open('site/google825b32406e7ffe9f.html','w').write('google-site-verification: google825b32406e7ffe9f.html')
open('site/robots.txt','w').write('User-agent: *\nAllow: /\nSitemap: '+B+'/sitemap.xml\n')
open('site/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>%s/%s</loc></url>\n'%(B,(k+'/' if k else '')) for k in P)+''.join('<url><loc>%s/%s/%s</loc></url>\n'%(B,l,(k+'/' if k else '')) for l in LP for k in LK)+'</urlset>\n')
with zipfile.ZipFile('site.zip','w',zipfile.ZIP_DEFLATED) as z:
    for r,_,fs in os.walk('site'):
        for f in fs:
            fp=os.path.join(r,f); z.write(fp,os.path.relpath(fp,'site'))
print(os.path.getsize('site.zip'))
