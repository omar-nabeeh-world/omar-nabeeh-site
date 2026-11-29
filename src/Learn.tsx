import React, { useEffect, useRef, useState } from 'react';
import { Emo, canSpeak, hush, speak } from './Emo';
import { smooth } from './Map';
import { Confetti, Nabeeh, Stars, tone } from './Game';
import { AREAS, Area, Lesson } from './content';
import { AGE, claimDaily, load, save, setAge, toggleHome } from './store';
import { HOME } from './challenges';
import { DEEP } from './deep';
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
        <div className="age-bar" role="group" aria-label={T('age_lbl')}>
            <span className="age-lbl"><Emo e="🎚️" />{T('age_lbl')}</span>
            {(['6-8', '9-12', 'teens'] as const).map(a => <button key={a} type="button" className={`age-btn${AGE === a ? ' on' : ''}`} aria-pressed={AGE === a} onClick={() => setAge(a)}>{T(a === '6-8' ? 'age_68' : a === '9-12' ? 'age_912' : 'age_teen')}</button>)}
        </div>
        <p className="age-note">{T('age_note')}</p>
        <div className="st-list">{AREAS.map(a => { const done = a.lessons.filter(x => l[x.id] !== undefined).length;
            return <button key={a.id} type="button" className="st-card" onClick={() => go(a.id)}><Emo e={a.ico} className="st-ico" /><span className="st-t">{LANG === 'ar' ? a.title : T(AT[a.id])}</span><span className="st-s">{localize(a).lessons.length} {T('lessons')}{LANG !== 'ar' && a.id !== 'mech' ? ' (AR)' : ''}</span><span className="st-new" style={{ background: '#1c6f7a' }}>{done}/{a.lessons.length}</span></button>; })}</div>
    </section>;
}

export function AreaPage({ id, sound, onBack }: { id: Area['id']; sound: boolean; onBack: () => void }) {
    const area = localize(AREAS.find(a => a.id === id)!);
    const [cur, setCur] = useState<number | null>(() => { const i = area.lessons.findIndex(x => x.id === location.hash.slice(1)); return i >= 0 ? i : null; });
    const [l, setL] = useState(() => load().learn || {});
    const done = (k: string, s: number) => setL(save({ learn: { ...(load().learn || {}), [k]: Math.max((load().learn || {})[k] || 0, s) }, when: { ...(load().when || {}), [k]: Date.now() } }).learn || {});
    const n = area.lessons.length;
    const doneN = area.lessons.filter(x => l[x.id] !== undefined).length;
    const next = Math.max(0, area.lessons.findIndex(x => l[x.id] === undefined));
    const W = 340, GAP = 118, TOP = 70;
    const pts = area.lessons.map((_, i) => [Math.round(W / 2 + Math.sin(i * 1.15) * 84), TOP + i * GAP] as [number, number]);
    const H = TOP * 2 + (n - 1) * GAP;
    useEffect(() => { if (cur === null) return; window.scrollTo({ top: 0, behavior: 'smooth' }); }, [cur]);
    if (cur !== null) {
        const lesson = area.lessons[cur];
        return <section className="pz-page lv-page">
            <LessonView key={lesson.id} lesson={lesson} idx={cur} total={n} sound={sound} onDone={s => done(lesson.id, s)} onBack={() => setCur(null)} onNext={cur + 1 < n ? () => setCur(cur + 1) : null} />
        </section>;
    }
    return <section className="pz-page">
        <button type="button" className="oj-back" onClick={onBack}>{T('back_lib')}</button>
        <header className="ap-head">
            <Emo e={area.ico} className="ap-ico" />
            <div className="ap-txt">
                <h1 className="pg-h">{area.title}</h1>
                <p className="pg-sub">{area.intro}</p>
                <div className="ap-prog" role="progressbar" aria-valuemin={0} aria-valuemax={n} aria-valuenow={doneN} aria-label={T('progress')}><i style={{ width: `${(doneN / n) * 100}%` }} /><span>{doneN} / {n}</span></div>
            </div>
        </header>
        {area.review && <p className="ap-note">{area.review}</p>}
        <div className="lp" style={{ width: W, height: H }}>
            <svg className="lp-road" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true" focusable="false">
                <path d={smooth(pts)} fill="none" stroke="var(--path-edge)" strokeWidth="26" strokeLinecap="round" />
                <path d={smooth(pts)} fill="none" stroke="var(--path)" strokeWidth="18" strokeLinecap="round" />
                <path d={smooth(pts)} fill="none" stroke="var(--path-dash)" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" />
            </svg>
            {area.lessons.map((x, i) => { const st = l[x.id]; const right = pts[i][0] < W / 2;
                return <button key={x.id} type="button" className={`lp-node${st !== undefined ? ' done' : ''}${i === next ? ' next' : ''} ${right ? 'lbl-r' : 'lbl-l'}`} style={{ left: pts[i][0], top: pts[i][1] }} onClick={() => { tone('tap', sound); setCur(i); }} aria-label={`${i + 1}. ${x.title}`}>
                    <span className="lp-pad"><Emo e={x.ico} /><span className="lp-num">{i + 1}</span></span>
                    <span className="lp-lbl"><b>{x.title}</b>{st !== undefined ? <Stars n={st} /> : i === next ? <em>{T('new')}</em> : <small>{x.sub}</small>}</span>
                </button>; })}
            {doneN < n && <div className="lp-nb" style={{ left: pts[next][0] + (pts[next][0] < W / 2 ? -58 : 58), top: pts[next][1] - 18 }} aria-hidden="true"><Nabeeh mood="happy" small /></div>}
            <div className="lp-goal" style={{ left: W / 2, top: H - 10 }} aria-hidden="true"><Emo e={doneN === n ? '🏆' : '🎁'} /></div>
        </div>
    </section>;
}

function LessonView({ lesson, idx, total, sound, onDone, onBack, onNext }: { lesson: Lesson; idx: number; total: number; sound: boolean; onDone: (s: number) => void; onBack: () => void; onNext: (() => void) | null }) {
    const dp = AGE !== '6-8' ? DEEP[lesson.id] : undefined; const v = dp ? { ...lesson, ...dp } : lesson;
    const [step, setStep] = useState(0); const [pick, setPick] = useState<number | null>(null); const [tries, setTries] = useState(0);
    const [reward, setReward] = useState<{ kind: 'new' | 'gold' | null; daily: string | null }>({ kind: null, daily: null });
    const fbRef = useRef<HTMLDivElement>(null);
    useEffect(() => { if (pick !== null) setTimeout(() => fbRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120); }, [pick]);
    const n = v.cards.length; const inQuiz = step >= n; const ok = pick === v.a;
    useEffect(() => () => hush(), []);
    useEffect(() => { hush(); }, [step, pick]);
    const choose = (i: number) => { if (pick !== null) return; setPick(i); const good = i === v.a; tone(good ? 'ok' : 'oops', sound);
        const prev = (load().learn || {})[lesson.id] || 0; const sc = good ? (tries === 0 ? 3 : 2) : 1; onDone(sc);
        setReward(good ? { kind: sc === 3 && prev < 3 ? 'gold' : prev < 2 ? 'new' : null, daily: claimDaily() } : { kind: null, daily: null }); };
    const text = inQuiz ? v.q : v.cards[step];
    const mood = !inQuiz ? (step === 0 ? 'happy' : 'think') : pick === null ? 'think' : ok ? 'happy' : 'oops';
    return <div className="lv">
        <div className="lv-top">
            <button type="button" className="lv-x" onClick={onBack} aria-label={T('close')}>✕</button>
            <div className="lv-bar" aria-label={`${Math.min(step, n) + 1} ${T('of')} ${n + 1}`}>{Array.from({ length: n + 1 }, (_, i) => <i key={i} className={i < step || (i === step && pick !== null) ? 'full' : i === step ? 'now' : ''} />)}</div>
            <span className="lv-count">{idx + 1}/{total}</span>
        </div>
        <div className={`lv-card${inQuiz ? ' is-quiz' : ''}`} key={step}>
            <div className="lv-head"><Emo e={lesson.ico} className="lv-ico" /><div><p className="lv-kicker">{inQuiz ? T('quiz') : `${step + 1} ${T('of')} ${n}`}</p><h2 className="lv-title">{lesson.title}</h2></div></div>
            <div className="lv-body">
                <div className="lv-nb"><Nabeeh mood={mood} /></div>
                <p className="lv-text">{text}</p>
            </div>
            {canSpeak && <button type="button" className="lv-say" onClick={() => speak(text + (inQuiz ? '. ' + v.opts.join('. ') : ''), LANG)}><Emo e="🔊" /> {T('listen')}</button>}
            {inQuiz && <div className="lv-opts">{v.opts.map((o, i) => <button key={i} type="button" disabled={pick !== null}
                className={`lv-opt${pick !== null ? (i === v.a ? ' good' : i === pick ? ' bad' : ' dim') : ''}`} onClick={() => choose(i)}><span className="lv-letter">{['أ', 'ب', 'ج'][i]}</span>{o}</button>)}</div>}
        </div>
        {!inQuiz && <div className="lv-actions">
            {step > 0 && <button type="button" className="oj-btn lv-prev" onClick={() => setStep(step - 1)}>{T('prev')}</button>}
            <button type="button" className="oj-btn oj-btn-go lv-go" onClick={() => { tone('tap', sound); setStep(step + 1); }}>{step + 1 < n ? T('next') : T('last')}</button>
        </div>}
        {pick !== null && <div ref={fbRef} className={`lv-fb ${ok ? 'ok' : 'no'}`} role="status">
            {ok && <Confetti />}
            <div className="lv-fb-h"><Emo e={ok ? '🎉' : '💡'} className="lv-fb-ico" /><b>{ok ? T('yes') : T('no')}</b>{ok && <Stars n={tries === 0 ? 3 : 2} big />}</div>
            <p>{v.why}</p>
            {ok && (reward.kind || reward.daily) && <div className="lv-reward">
                {reward.kind && <div className="lv-rw"><span className={`sk on peel${reward.kind === 'gold' ? ' gold' : ''}`}><Emo e={lesson.ico} /></span><b>{T(reward.kind === 'gold' ? 'new_gold' : 'new_sticker')}</b></div>}
                {reward.daily && <div className="lv-rw"><span className="sk on peel late"><Emo e={reward.daily} /></span><b>{T('and_daily')}</b></div>}
            </div>}
            {ok && LANG === 'ar' && HOME[lesson.id] && <HomeChallenge id={lesson.id} sound={sound} />}
            <div className="lv-actions">
                {!ok && <button type="button" className="oj-btn" onClick={() => { setPick(null); setTries(tries + 1); }}>{T('try_again')}</button>}
                {onNext ? <button type="button" className="oj-btn oj-btn-go lv-go" onClick={onNext}>{T('next_lesson')}</button> : <button type="button" className="oj-btn oj-btn-go lv-go" onClick={onBack}>{T('ok')}</button>}
            </div>
        </div>}
        {(lesson.src || lesson.note) && <p className="lv-src">{lesson.src ? <>{T('src')}<a href={lesson.src.u} target="_blank" rel="noopener noreferrer">{lesson.src.t}</a></> : lesson.note}</p>}
    </div>;
}

export function HomeChallenge({ id, sound }: { id: string; sound: boolean }) {
    const [on, setOn] = useState(() => !!(load().homeDone || {})[id]);
    return <div className={`lv-home${on ? ' on' : ''}`}>
        <Emo e="🏠" className="lv-home-ico" />
        <div className="lv-home-t"><b>{T('home_ch')}</b><p>{HOME[id]}</p></div>
        <button type="button" className="lv-home-btn" aria-pressed={on} onClick={() => { const v = toggleHome(id); setOn(v); if (v) tone('ok', sound); }}>{on ? <><Emo e="✅" />{T('home_did')}</> : T('home_mark')}</button>
    </div>;
}
