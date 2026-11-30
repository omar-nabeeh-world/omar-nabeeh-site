// حزم الدول: الاختيار على الجهاز بس (localStorage)، والافتراضي مصر. مصر مفيهاش أي تغيير.
// كل معلومة في حزمة السعودية والمغرب ليها مصدر رسمي مكتوب في الدرس.
export type CC = 'eg' | 'sa' | 'ma';
export const COUNTRIES: { id: CC; name: string; ccy: string; ccySrc?: { t: string; u: string } }[] = [
    { id: 'eg', name: 'مصر', ccy: 'جنيه' },
    { id: 'sa', name: 'السعودية', ccy: 'ريال', ccySrc: { t: 'SAMA: Saudi Arabian Monetary Law', u: 'https://www.rulebook.sama.gov.sa/en/saudi-arabian-monetary-law' } },
    { id: 'ma', name: 'المغرب', ccy: 'درهم', ccySrc: { t: 'Bank Al-Maghrib: Espace enfants', u: 'https://www.bkam.ma/pedagogique/Espace-enfants/Fiches-d-information2/Fiches-d-information' } },
];
const KEY = 'omar-country';
export const hasCountry = (): boolean => { try { return !!localStorage.getItem(KEY); } catch { return true; } };
export const COUNTRY: CC = (() => { try { const v = localStorage.getItem(KEY); return v === 'sa' || v === 'ma' ? v : 'eg'; } catch { return 'eg'; } })();
export function setCountry(c: CC) { try { localStorage.setItem(KEY, c); location.reload(); } catch { /* optional */ } }
export const CCY = COUNTRIES.find(c => c.id === COUNTRY)!.ccy;
export function cur<T>(x: T): T {
    if (COUNTRY === 'eg') return x;
    if (typeof x === 'string') return x.replace(/جنيه/g, CCY) as unknown as T;
    if (Array.isArray(x)) return x.map(cur) as unknown as T;
    if (x && typeof x === 'object') { const o: Record<string, unknown> = {}; for (const k in x) o[k] = k === 'u' ? (x as Record<string, unknown>)[k] : cur((x as Record<string, unknown>)[k]); return o as T; }
    return x;
}
type Over = { title?: string; sub?: string; cards?: string[]; q?: string; opts?: string[]; a?: number; why?: string; src?: { t: string; u: string }; note?: string };
const ALL: Record<'sa' | 'ma', Record<string, Over>> = {
 "sa": {
  "sa5": {
   "title": "أرقام الطوارئ في السعودية",
   "sub": "٩٩٧ و٩٩٨ و٩٩٩ و٩١١",
   "cards": [
    "الإسعاف (الهلال الأحمر): ٩٩٧، لو حد اتعوّر أو تعب جامد.",
    "الدفاع المدني (المطافي): ٩٩٨، لو فيه حريقة.",
    "الشرطة: ٩٩٩. ورقم ٩١١ الموحد شغال في مكة المكرمة والمدينة المنورة والرياض والمنطقة الشرقية بس. في باقي مناطق المملكة اتصل بـ٩٩٩. احفظهم مع رقم أهلك، واتصل بيهم في الطوارئ بس."
   ],
   "q": "جدّك وقع ومش قادر يقوم. تتصل بأنهي رقم؟",
   "opts": [
    "٩٩٧",
    "٩٩٨",
    "٩٩٩"
   ],
   "a": 0,
   "why": "٩٩٧ هو رقم الإسعاف (الهلال الأحمر) في السعودية.",
   "src": {
    "t": "المنصة الوطنية (my.gov.sa): أرقام الطوارئ",
    "u": "https://my.gov.sa/ar/emergency-contact"
   }
  },
  "s3": {
   "title": "حاجة ضايقتني",
   "sub": "قول لحد كبير تثق فيه فوراً",
   "cards": [
    "لو شفت حاجة على النت خلتك زعلان أو متضايق أو خايف، قول لوالدك أو لحد كبير بتثق فيه فوراً.",
    "اللي بيحصل ده عمره ما يكون غلطتك، ومتخبيهوش كسر.",
    "في السعودية فيه خط مساندة الطفل ١١٦١١١ تابع لبرنامج الأمان الأسري الوطني. بيقدّم استشارة مجانية للأطفال اللي بيتعرضوا لإيذاء أو إهمال، كل يوم من ٧ الصبح لـ١١ بالليل (بالعربي والإنجليزي)."
   ],
   "src": {
    "t": "هيئة الاتصالات: الخطة الوطنية للترقيم (١١٦١١١ خط مساعدة الأطفال، برنامج الأمان الأسري)",
    "u": "https://www.cst.gov.sa/about/Numbering"
   }
  },
  "n5": {
   "title": "الحِجر (مدائن صالح)",
   "sub": "مقابر منحوتة في الصخر",
   "cards": [
    "موقع الحِجر الأثري (مدائن صالح) في السعودية هو أول موقع سعودي يتسجل في قايمة التراث العالمي لليونسكو.",
    "هو أكبر موقع محفوظ لحضارة الأنباط جنوب البتراء في الأردن.",
    "فيه ١١١ مقبرة ضخمة، منها ٩٤ واجهاتها مزخرفة، وفيه آبار مياه."
   ],
   "q": "الحِجر أول موقع سعودي في إيه؟",
   "opts": [
    "قايمة التراث العالمي لليونسكو",
    "كأس العالم",
    "قايمة الحيوانات"
   ],
   "a": 0,
   "why": "الحِجر هو أول موقع سعودي يتسجل في قايمة التراث العالمي.",
   "src": {
    "t": "UNESCO World Heritage Centre: Hegra Archaeological Site",
    "u": "https://whc.unesco.org/en/list/1293"
   }
  },
  "n13": {
   "title": "حي الطريف في الدرعية",
   "sub": "أول عاصمة للدولة السعودية",
   "cards": [
    "حي الطريف في الدرعية شمال غرب الرياض، في قلب شبه الجزيرة العربية.",
    "كان أول عاصمة لأسرة آل سعود، وتأسس في القرن الخامس عشر.",
    "فيه طراز معماري اسمه النجدي، خاص بوسط شبه الجزيرة العربية، وهو من مواقع التراث العالمي لليونسكو."
   ],
   "q": "حي الطريف كان إيه؟",
   "opts": [
    "أول عاصمة لأسرة آل سعود",
    "مطار",
    "ملعب كورة"
   ],
   "a": 0,
   "why": "كان أول عاصمة لأسرة آل سعود، حسب اليونسكو.",
   "src": {
    "t": "UNESCO World Heritage Centre: At-Turaif District in ad-Dir'iyah",
    "u": "https://whc.unesco.org/en/list/1329"
   }
  }
 },
 "ma": {
  "sa5": {
   "title": "أرقام الطوارئ في المغرب",
   "sub": "١٥ و١٩ و١٧٧",
   "cards": [
    "الإسعاف والمطافي (الوقاية المدنية): ١٥، لو حد اتعوّر أو فيه حريقة.",
    "الشرطة: ١٩، أو ١١٢ من الموبايل. والدرك الملكي: ١٧٧.",
    "وفيه رقم ١٤١ للمساعدة الطبية الاستعجالية (سامو). احفظهم مع رقم أهلك، واتصل بيهم في الطوارئ بس."
   ],
   "q": "جدّك وقع ومش قادر يقوم. تتصل بأنهي رقم؟",
   "opts": [
    "١٥",
    "١٩",
    "١٧٧"
   ],
   "a": 0,
   "why": "١٥ هو رقم الوقاية المدنية (الإسعاف والمطافي) في المغرب.",
   "src": {
    "t": "الخارجية الفرنسية: المغرب، أرقام مفيدة (الشرطة ١٩، الدرك ١٧٧، المطافي ١٥)",
    "u": "https://www.diplomatie.gouv.fr/fr/information-par-pays/maroc/conseils-aux-voyageurs-contacts-utiles"
   }
  },
  "s3": {
   "title": "حاجة ضايقتني",
   "sub": "قول لحد كبير تثق فيه فوراً",
   "cards": [
    "لو شفت حاجة على النت خلتك زعلان أو متضايق أو خايف، قول لوالدك أو لحد كبير بتثق فيه فوراً.",
    "اللي بيحصل ده عمره ما يكون غلطتك، ومتخبيهوش كسر.",
    "في المغرب فيه الرقم ٢٥١١ للأطفال: مجاني وسري، كل يوم من ٩ الصبح لـ٤ العصر. وممكن كمان تبلّغ من موقع 2511.ma. وفي الخطر الشديد اتصل بالطوارئ."
   ],
   "src": {
    "t": "2511.ma: المرصد الوطني لحقوق الطفل (ONDE)",
    "u": "https://2511.ma/"
   }
  },
  "n5": {
   "title": "قصر آيت بن حدو",
   "sub": "مدينة من الطين",
   "cards": [
    "قصر آيت بن حدو في إقليم ورزازات، جنوب المغرب.",
    "القصر مجموعة بيوت من الطين محاطة بأسوار عالية، وفيها أبراج في الأركان.",
    "ده نوع من البيوت التقليدية قبل الصحرا الكبيرة، ومسجل في قايمة التراث العالمي لليونسكو."
   ],
   "q": "قصر آيت بن حدو مبني من إيه؟",
   "opts": [
    "الطين",
    "الزجاج",
    "البلاستيك"
   ],
   "a": 0,
   "why": "هو مجموعة مباني من الطين محاطة بأسوار، حسب اليونسكو.",
   "src": {
    "t": "UNESCO World Heritage Centre: Ksar of Ait-Ben-Haddou",
    "u": "https://whc.unesco.org/en/list/444"
   }
  },
  "n13": {
   "title": "مدينة فاس القديمة",
   "sub": "العاصمة الثقافية والروحية",
   "cards": [
    "مدينة فاس تأسست في القرن التاسع.",
    "وصلت لأوج ازدهارها في القرنين الثالث عشر والرابع عشر تحت حكم المرينيين، وكانت عاصمة المملكة.",
    "العاصمة السياسية اتنقلت للرباط سنة ١٩١٢، لكن فاس فضلت العاصمة الثقافية والروحية للمغرب."
   ],
   "q": "فاس فضلت إيه للمغرب بعد نقل العاصمة للرباط؟",
   "opts": [
    "العاصمة الثقافية والروحية",
    "عاصمة الرياضة",
    "عاصمة المطارات"
   ],
   "a": 0,
   "why": "اليونسكو بتقول إن فاس حافظت على مكانتها كعاصمة ثقافية وروحية.",
   "src": {
    "t": "UNESCO World Heritage Centre: Medina of Fez",
    "u": "https://whc.unesco.org/en/list/170"
   }
  }
 }
};
export const PACK: Record<string, Over> = COUNTRY === 'eg' ? {} : ALL[COUNTRY];
