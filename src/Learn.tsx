import React, { useState } from 'react';
import { Confetti, Nabeeh, Stars, tone } from './Game';
import { AREAS, Area, Lesson } from './content';
import { load, save } from './store';
import { LANG, MECH_T, T } from './i18n';
const rot = (x: Lesson, i: number): Lesson => { const k = i % 3; return { ...x, opts: x.opts.map((_, j) => x.opts[(j - k + 3) % 3]), a: (x.a + k) % 3 }; };
const localize = (area: Area): Area => { if (area.id !== 'mech') return area; const tr = LANG !== 'ar' ? MECH_T[LANG] : null; return { ...area, title: LANG === 'ar' ? area.title : T('a_mech'), intro: LANG === 'ar' ? area.intro : T('a_mech_intro'), review: LANG === 'ar' ? undefined : T('review'), lessons: (tr ? area.lessons.slice(0, tr.length) : area.lessons).map((x, i) => rot(tr ? { ...x, title: tr[i][0], sub: tr[i][1], cards: tr[i][2], q: tr[i][3], opts: tr[i][4], why: tr[i][5] } : x, i)) }; };
const AT: Record<string, string> = { safety: 'a_saf', values: 'a_val', nature: 'a_nat', mech: 'a_mech', sport: 'a_sport', shop: 'a_shop', feel: 'a_feel', body: 'a_body', friends: 'a_friends', safe: 'a_safe', create: 'a_create' };

export function LibraryPage({ onHome, go }: { onHome: () => void; go: (p: Area['id']) => void }) {
    const l = load().learn || {};
    return <section className="pz-page">
        <button type="button" className="oj-back" onClick={onHome}>{T('back_home')}</button>
        <h1 className="pg-h">{T('lib_h')}</h1>
        <p className="pg-sub">{T('lib_sub')}</p>
        <div className="st-list">{AREAS.map(a => { const done = a.lessons.filter(x => l[x.id] !== undefined).length;
            return <button key={a.id} type="button" className="st-card" onClick={() => go(a.id)}><span className="st-ico">{a.ico}</span><span className="st-t">{LANG === 'ar' ? a.title : T(AT[a.id])}</span><span className="st-s">{localize(a).lessons.length} {T('lessons')}{LANG !== 'ar' && a.id !== 'mech' ? ' (AR)' : ''}</span><span className="st-new" style={{ background: '#1c6f7a' }}>{done}/{a.lessons.length}</span></button>; })}</div>
    </section>;
}

export function AreaPage({ id, sound, onBack }: { id: Area['id']; sound: boolean; onBack: () => void }) {
    const area = localize(AREAS.find(a => a.id === id)!);
    const [cur, setCur] = useState<Lesson | null>(null);
    const [l, setL] = useState(() => load().learn || {});
    const done = (k: string, s: number) => setL(save({ learn: { ...(load().learn || {}), [k]: Math.max((load().learn || {})[k] || 0, s) } }).learn);
    return <section className="pz-page">
        <button type="button" className="oj-back" onClick={cur ? () => setCur(null) : onBack}>{cur ? '← ' + area.title : T('back_lib')}</button>
        <h1 className="pg-h">{area.title} {area.ico}</h1>
        {!cur && <>
            <p className="pg-sub">{area.intro}</p>
            {area.review && <p className="pg-sub" style={{ fontWeight: 700 }}>{area.review}</p>}
            <div className="st-list">{area.lessons.map(x => <button key={x.id} type="button" className="st-card" onClick={() => setCur(x)}>
                <span className="st-ico">{x.ico}</span><span className="st-t">{x.title}</span><span className="st-s">{x.sub}</span>{l[x.id] !== undefined ? <Stars n={l[x.id]} /> : <span className="st-new">{T('new')}</span>}</button>)}</div></>}
        {cur && <LessonView key={cur.id} lesson={cur} sound={sound} onDone={s => done(cur.id, s)} onBack={() => setCur(null)} />}
    </section>;
}

function LessonView({ lesson, sound, onDone, onBack }: { lesson: Lesson; sound: boolean; onDone: (s: number) => void; onBack: () => void }) {
    const [step, setStep] = useState(0); const [pick, setPick] = useState<number | null>(null);
    const n = lesson.cards.length; const inQuiz = step >= n;
    const choose = (i: number) => { if (pick !== null) return; setPick(i); const ok = i === lesson.a; tone(ok ? 'ok' : 'oops', sound); onDone(ok ? 3 : 1); };
    const ok = pick === lesson.a;
    return <div>
        <h3 className="pg-h sm">{lesson.ico} {lesson.title}</h3>
        {!inQuiz && <div>
            <div className="pz-prog">{step + 1} {T('of')} {n}</div>
            <div className="st-row"><div className="st-nb"><Nabeeh mood="think" /></div><div className="st-bubble" key={step}>{lesson.cards[step]}</div></div>
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={() => { tone('tap', sound); setStep(step + 1); }}>{step + 1 < n ? T('next') : T('last')}</button></div>
        </div>}
        {inQuiz && <div>
            <div className="st-row"><div className="st-nb"><Nabeeh mood={pick === null ? 'think' : ok ? 'happy' : 'oops'} /></div><div className="st-bubble">{lesson.q}</div></div>
            <div className="st-choices">{lesson.opts.map((o, i) => <button key={i} type="button" disabled={pick !== null}
                className={`st-choice${pick !== null ? (i === lesson.a ? ' good' : i === pick ? ' bad' : '') : ''}`} onClick={() => choose(i)}>{o}</button>)}</div>
            {pick !== null && <div className="pz-why"><b>{ok ? T('yes') : T('no')}</b>{lesson.why}
                {ok && <Confetti />}
                <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={onBack}>{T('ok')}</button></div></div>}
        </div>}
        {(lesson.src || lesson.note) && <p className="pg-sub" style={{ fontSize: 13, marginTop: 14 }}>{lesson.src ? <>{T('src')}<a href={lesson.src.u} target="_blank" rel="noopener noreferrer">{lesson.src.t}</a></> : lesson.note}</p>}
    </div>;
}
