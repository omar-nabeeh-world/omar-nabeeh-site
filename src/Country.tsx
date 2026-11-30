import React, { useState } from 'react';
import { COUNTRIES, COUNTRY, hasCountry, setCountry, CC } from './packs';
import { tone } from './Game';


const FLAGS: Record<string, React.ReactNode> = {
    eg: <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="13.4" fill="#ce1126"/><rect y="13.3" width="60" height="13.4" fill="#fff"/><rect y="26.6" width="60" height="13.4" fill="#111"/><path d="M30 14.5l3 4.5h-6zM25.5 20.5h9v3.2c0 1.5-2 2.6-4.5 2.6s-4.5-1.100-4.5-2.600z" fill="#c09300"/></svg>,
    sa: <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#006c35"/><path d="M16 15q14-5 28 0" stroke="#fff" strokeWidth="2.600" fill="none" strokeLinecap="round"/><path d="M14 29h32" stroke="#fff" strokeWidth="2.200" strokeLinecap="round"/><path d="M40 29l5-1.500v3z" fill="#fff"/></svg>,
    ma: <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#c1272d"/><path d="M30 10.5l2.600 8h8.400l-6.800 4.900 2.600 8L30 26.500l-6.800 4.900 2.600-8L19 18.500h8.400z" fill="none" stroke="#006233" strokeWidth="2.200" strokeLinejoin="round"/></svg>,
};

// اختيار البلد: بيتحفظ على الجهاز بس. مصر هي الأساسي.
export function CountryPicker({ always }: { always?: boolean }) {
    const [seen, setSeen] = useState(hasCountry());
    if (seen && !always) return null;
    const pick = (c: CC) => { if (c === COUNTRY) { try { localStorage.setItem('omar-country', c); } catch { /* optional */ } setSeen(true); } else setCountry(c); };
    return <section className="cp-box" dir="rtl" lang="ar" aria-label="اختار بلدك">
        <h2 className="pg-h sm">إنت فين؟ اختار بلدك</h2>
        <p className="cp-n">الدروس بتفضل بالعربي المصري. اختيارك بيغيّر أرقام الطوارئ والعملة والمعلومات المحلية بس. بيتحفظ على جهازك، من غير حسابات ولا تتبع.</p>
        <div className="cp-row" role="group" aria-label="البلد">{COUNTRIES.map(c => <button key={c.id} type="button" className={`cp-btn cp-${c.id}`} aria-pressed={c.id === COUNTRY && (seen || always) ? true : false} onClick={() => pick(c.id)}><span className="cp-fl">{FLAGS[c.id]}</span><span className="cp-nm">{c.name}</span></button>)}</div>
        {COUNTRY !== 'eg' && <p className="cp-n">العملة: {COUNTRIES.find(c => c.id === COUNTRY)!.ccy}. المصدر: <a href={COUNTRIES.find(c => c.id === COUNTRY)!.ccySrc!.u} target="_blank" rel="noopener noreferrer">{COUNTRIES.find(c => c.id === COUNTRY)!.ccySrc!.t}</a></p>}
    </section>;
}

const STOPS = [
    { id: 'eg', name: 'مصر', art: 'M10 70 L50 18 L90 70Z|M50 18 L50 70|M60 70 L82 38 L104 70Z', fill: '#e8b23a',
        fact: 'الأهرامات في سلسلة مواقع من الجيزة لدهشور. مدينة منف كانت عاصمة الدولة القديمة في مصر، وفيها مقابر ومعابد وأهرامات.', q: 'منف كانت إيه في الدولة القديمة؟', o: ['عاصمة', 'مطار', 'ميناء'], src: { t: 'UNESCO: Memphis and its Necropolis, the Pyramid Fields from Giza to Dahshur', u: 'https://whc.unesco.org/en/list/86' } },
    { id: 'sa', name: 'السعودية', art: 'M14 72 V34 Q14 22 28 22 H44 Q58 22 58 34 V72Z|M26 72 V52 H46 V72|M70 72 V40 M70 40 Q58 36 54 28 M70 40 Q82 36 88 28', fill: '#d9a066',
        fact: 'الحِجر (مدائن صالح) هو أول موقع سعودي يتسجل في قايمة التراث العالمي. فيه ١١١ مقبرة ضخمة منحوتة، منها ٩٤ واجهاتها مزخرفة.', q: 'كام مقبرة ضخمة في الحِجر؟', o: ['١١١', '١١', '١٠٠٠'], src: { t: 'UNESCO: Hegra Archaeological Site', u: 'https://whc.unesco.org/en/list/1293' } },
    { id: 'ma', name: 'المغرب', art: 'M12 72 V32 H24 V22 H36 V32 H48 V22 H60 V32 H72 V22 H84 V32 H96 V72Z|M42 72 V54 Q54 40 66 54 V72', fill: '#d98a5a',
        fact: 'قصر آيت بن حدو في إقليم ورزازات بجنوب المغرب. بيوته من الطين، ومحاطة بأسوار عالية وأبراج في الأركان.', q: 'بيوت قصر آيت بن حدو مبنية من إيه؟', o: ['الطين', 'الزجاج', 'الحديد'], src: { t: 'UNESCO: Ksar of Ait-Ben-Haddou', u: 'https://whc.unesco.org/en/list/444' } },
];
const PK = 'omar-passport';
export const passportGot = (): Record<string, number> => { try { return JSON.parse(localStorage.getItem(PK) || '{}') || {}; } catch { return {}; } };
export const passportCount = () => Object.keys(passportGot()).filter(k => STOPS.some(s => s.id === k)).length;
export const PASSPORT_TOTAL = STOPS.length;

export function Passport({ sound }: { sound: boolean }) {
    const [got, setGot] = useState(passportGot()); const [open, setOpen] = useState<string | null>(null); const [msg, setMsg] = useState('');
    const win = (id: string) => { const n = { ...got, [id]: 1 }; setGot(n); try { localStorage.setItem(PK, JSON.stringify(n)); } catch { /* optional */ } tone('ok', sound); };
    return <section className="al-sec pp-sec"><h2 className="al-h"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><rect x="5" y="2.5" width="14" height="19" rx="2.5" fill="#1c6f7a" stroke="#2a2230" strokeWidth="1.6"/><circle cx="12" cy="10" r="3.6" fill="none" stroke="#ffd54a" strokeWidth="1.6"/><path d="M8.5 10h7M12 6.4v7.2" stroke="#ffd54a" strokeWidth="1.2"/><path d="M8.5 17.5h7" stroke="#ffd54a" strokeWidth="1.6" strokeLinecap="round"/></svg><span>جواز سفر نبيه</span><em>{STOPS.filter(s => got[s.id]).length}/{STOPS.length}</em></h2>
        <p className="cp-n">عمر ونبيه بيزوروا بلاد. افتح كل بلد، اقرا المعلومة وجاوب، وخد ختم وكلمة «مرحبا».</p>
        <div className="pp-stamps">{STOPS.map((s, i) => <div key={s.id} className={`pp-slot${got[s.id] ? ' on' : ''}`} style={{ '--t': ((i % 3) - 1) * 4 + 'deg' } as React.CSSProperties}>{got[s.id] ? <>{s.name}<br />مرحبا ✔</> : '؟'}</div>)}</div>
        {STOPS.map(s => <div key={s.id} className="pp-stop">
            <button type="button" className={`pp-btn${got[s.id] ? ' done' : ''}`} aria-expanded={open === s.id} onClick={() => { setOpen(open === s.id ? null : s.id); setMsg(''); }}>
                <svg viewBox="0 0 108 84" width="86" height="66" aria-hidden="true" focusable="false">{s.art.split('|').map((d, i) => <path key={i} d={d} fill={i === 0 ? s.fill : 'none'} stroke="#2a2230" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />)}</svg>
                <b>{s.name}</b><span>{got[s.id] ? 'اتختم ✔' : 'اضغط وافتح'}</span></button>
            {open === s.id && <div className="pp-dt"><p className="pp-hi">مرحبا من {s.name}!</p><p>{s.fact}</p><p className="pp-q">{s.q}</p>
                <div className="pp-op">{s.o.map((t, i) => <button key={i} type="button" onClick={() => { if (i === 0) { win(s.id); setMsg('صح! خدت ختم ' + s.name + ' وكلمة «مرحبا».'); } else { tone('oops', sound); setMsg('جرّب تاني.'); } }}>{t}</button>)}</div>
                <p className="pp-rs" role="status">{msg}</p>
                <p className="lv-src">المصدر: <a href={s.src.u} target="_blank" rel="noopener noreferrer">{s.src.t}</a></p></div>}
        </div>)}
    </section>;
}
