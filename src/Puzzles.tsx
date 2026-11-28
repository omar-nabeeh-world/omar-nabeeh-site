import { Emo } from './Emo';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Confetti, Nabeeh, Stars, tone } from './Game';
import { load, save } from './store';

type Q = { q: string; opts: string[]; a: number; why: string };
const QS: Q[] = [
    { q: 'نبيه بيعد: 2، 4، 6، 8، ... إيه الرقم اللي جاي؟', opts: ['9', '10', '12'], a: 1, why: 'كل مرة بنزود ٢، يعني بعد ٨ بييجي ١٠.' },
    { q: '🔴🔵🔴🔵🔴 ... إيه اللي بييجي بعد كده؟', opts: ['🔴', '🔵', '🟡'], a: 1, why: 'النمط أحمر، أزرق، أحمر، أزرق. بعد الأحمر بييجي الأزرق.' },
    { q: 'مين اللي مش زي الباقي؟  🍎  🍌  🚗  🍇', opts: ['🍎', '🚗', '🍇'], a: 1, why: 'العربية مش فاكهة.' },
    { q: 'نبيه معاه ٣ بطاريات وكل روبوت محتاج ٢. كام روبوت يشتغل كامل؟', opts: ['١', '٢', '٣'], a: 0, why: '٣ ÷ ٢ = ١ ونص، فروبوت واحد بس يشتغل كامل.' },
    { q: 'لو شغّلت الأمر مرتين: print("نبيه") هيطلع إيه؟', opts: ['نبيه مرة واحدة', 'نبيه، نبيه (سطرين)', 'مفيش حاجة'], a: 1, why: 'كل print بيطبع سطر، فمرتين يعني سطرين.' },
    { q: '1، 1، 2، 3، 5، 8 ... الرقم اللي جاي؟', opts: ['11', '12', '13'], a: 2, why: 'كل رقم هو مجموع اللي قبله: ٥ + ٨ = ١٣.' },
];

export function PuzzlesPage({ sound, onHome }: { sound: boolean; onHome: () => void }) {
    const [mode, setMode] = useState<'menu' | 'quiz' | 'memory'>('menu');
    const [best, setBest] = useState(() => load());
    return <section className="pz-page">
        <button type="button" className="oj-back" onClick={mode === 'menu' ? onHome : () => setMode('menu')}>{mode === 'menu' ? '← الرئيسية' : '← الألعاب'}</button>
        <h1 className="pg-h">ألعاب نبيه</h1>
        {mode === 'menu' && <div className="st-list">
            <button type="button" className="st-card" onClick={() => setMode('quiz')}><Emo e="🧩" className="st-ico" /><span className="st-t">ألغاز العقل</span><span className="st-s">٦ ألغاز نمط ومنطق</span>{best.puzzles > 0 ? <Stars n={best.puzzles} /> : <span className="st-new">ابدأ</span>}</button>
            <button type="button" className="st-card" onClick={() => setMode('memory')}><Emo e="🃏" className="st-ico" /><span className="st-t">ذاكرة الروبوت</span><span className="st-s">اقلب الكروت وطابق الأزواج</span>{best.memory > 0 ? <Stars n={best.memory} /> : <span className="st-new">ابدأ</span>}</button>
        </div>}
        {mode === 'quiz' && <Quiz sound={sound} onDone={s => setBest(save({ puzzles: Math.max(load().puzzles, s) }))} />}
        {mode === 'memory' && <Memory sound={sound} onDone={s => setBest(save({ memory: Math.max(load().memory, s) }))} />}
    </section>;
}

function Quiz({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [i, setI] = useState(0); const [pick, setPick] = useState<number | null>(null); const [right, setRight] = useState(0);
    const fin = i >= QS.length;
    const stars = right >= QS.length ? 3 : right >= 4 ? 2 : right >= 2 ? 1 : 0;
    useEffect(() => { if (fin) { tone(stars ? 'win' : 'oops', sound); onDone(stars); } }, [fin]);
    if (fin) return <div className="st-end">{stars >= 2 && <Confetti />}<Stars n={stars} big /><p className="st-lesson">جاوبت صح {right} من {QS.length}.</p>
        <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={() => { setI(0); setPick(null); setRight(0); }}>العب تاني ↺</button></div></div>;
    const q = QS[i];
    const choose = (k: number) => { if (pick !== null) return; setPick(k); if (k === q.a) { setRight(r => r + 1); tone('ok', sound); } else tone('oops', sound); };
    return <div>
        <div className="pz-prog">لغز {i + 1} من {QS.length}</div>
        <div className="st-row"><div className="st-nb"><Nabeeh mood={pick === null ? 'think' : pick === q.a ? 'happy' : 'oops'} /></div><div className="st-bubble" key={i}>{q.q}</div></div>
        <div className="st-choices">{q.opts.map((o, k) => <button key={k} type="button" disabled={pick !== null}
            className={`st-choice${pick !== null ? (k === q.a ? ' good' : k === pick ? ' bad' : '') : ''}`} onClick={() => choose(k)}>{o}</button>)}</div>
        {pick !== null && <div className="pz-why"><b>{pick === q.a ? 'برافو! ' : 'قربت! '}</b>{q.why}
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={() => { setI(i + 1); setPick(null); }}>{i + 1 < QS.length ? 'اللغز اللي بعده ←' : 'شوف نجومك'}</button></div></div>}
    </div>;
}

const FACES = ['🤖', '🧢', '⭐', '🚀', '💡', '🎮'];
function Memory({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const deck = useMemo(() => { const d = [...FACES, ...FACES].map((f, i) => ({ f, id: i })); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; }, []);
    const [open, setOpen] = useState<number[]>([]); const [got, setGot] = useState<number[]>([]); const [moves, setMoves] = useState(0);
    const lock = useRef(false);
    const win = got.length === deck.length;
    const stars = moves <= 8 ? 3 : moves <= 12 ? 2 : 1;
    useEffect(() => { if (win) { tone('win', sound); onDone(stars); } }, [win]);
    const flip = (i: number) => {
        if (lock.current || open.includes(i) || got.includes(i)) return;
        tone('tap', sound);
        const o = [...open, i]; setOpen(o);
        if (o.length === 2) {
            setMoves(m => m + 1); lock.current = true;
            if (deck[o[0]].f === deck[o[1]].f) { setTimeout(() => { setGot(g => [...g, ...o]); setOpen([]); lock.current = false; tone('ok', sound); }, 450); }
            else setTimeout(() => { setOpen([]); lock.current = false; }, 800);
        }
    };
    return <div>
        <div className="pz-prog">حركات: {moves}</div>
        <div className="mm-grid">{deck.map((c, i) => { const up = open.includes(i) || got.includes(i);
            return <button key={c.id} type="button" className={`mm-card${up ? ' up' : ''}${got.includes(i) ? ' got' : ''}`} onClick={() => flip(i)} aria-label={up ? c.f : 'كارت مقلوب'}><span>{up ? c.f : '❓'}</span></button>; })}</div>
        {win && <div className="st-end"><Confetti /><Stars n={stars} big /><p className="st-lesson">خلصت في {moves} حركة. أقل من ٨ حركات = ٣ نجوم!</p>
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={() => location.reload()}>لعب تاني ↺</button></div></div>}
    </div>;
}
