import React, { useState } from 'react';
import { Stars, tone } from './Game';
import { Emo } from './Emo';
import { AREAS } from './content';
import { STORIES } from './Stories';
import { DAILY, dailyState, gameStars, load } from './store';
import { LANG, T } from './i18n';
import { CardMaker } from './Week';
import { Passport, passportCount, PASSPORT_TOTAL } from './Country';

const AT: Record<string, string> = { safety: 'a_saf', values: 'a_val', nature: 'a_nat', mech: 'a_mech', sport: 'a_sport', shop: 'a_shop', feel: 'a_feel', body: 'a_body', friends: 'a_friends', safe: 'a_safe', create: 'a_create' };
// الملصق بيتكسب لما الطفل يجاوب صح (نجمتين أو ٣)
export const hasSticker = (v: number | undefined) => (v ?? 0) >= 2;
export function stickerCount() { const l = load().learn || {}; const all = AREAS.flatMap(a => a.lessons); return { got: all.filter(x => hasSticker(l[x.id])).length + dailyState().got.length + passportCount(), total: all.length + DAILY.length + PASSPORT_TOTAL }; }
const tilt = (k: string) => ([...k].reduce((a, c) => a + c.charCodeAt(0), 0) % 7) - 3;

function Sticker({ e, on, label, sound, gold }: { e: string; on: boolean; label: string; sound: boolean; gold?: boolean }) {
    const [pop, setPop] = useState(0);
    return <button type="button" className={`sk${on ? ' on' : ''}${gold ? ' gold' : ''}${pop ? ' pop' : ''}`} style={{ '--tilt': tilt(label) + 'deg' } as React.CSSProperties}
        onClick={() => { if (!on) return; tone('tap', sound); setPop(p => p + 1); setTimeout(() => setPop(0), 520); }} aria-label={on ? label : T('locked') + ': ' + label} title={label}>
        <Emo e={e} />{!on && <span className="sk-q" aria-hidden="true">?</span>}
    </button>;
}

export function AlbumPage({ sound, onHome, go }: { sound: boolean; onHome: () => void; go: (p: string) => void }) {
    const l = load().learn || {}; const d = dailyState(); const c = stickerCount(); const s = load(); const g = gameStars(); const [card, setCard] = useState(false);
    const adv = [
        { e: '⭐', t: T('b1'), on: g.some(x => x > 0) || Object.values(s.stories).some(x => x > 0) || s.puzzles > 0 || s.memory > 0 },
        { e: '🏝️', t: T('b2'), on: g.length >= 6 && g.every(x => x > 0) },
        { e: '📖', t: T('b3'), on: STORIES.every(st => (s.stories[st.id] ?? -1) >= 2) },
        { e: '🧠', t: T('b4'), on: s.puzzles >= 2 },
        { e: '🃏', t: T('b5'), on: s.memory >= 3 },
        { e: '🔧', t: T('b6'), on: (s.maker.circuit ?? 0) > 0 && (s.maker.robot ?? 0) > 0 },
    ];
    return <section className="pz-page al-page">
        <button type="button" className="oj-back" onClick={onHome}>{T('back_home')}</button>
        <header className="al-cover">
            <Emo e="📒" className="al-cover-ico" />
            <div><h1 className="pg-h">{T('album')}</h1><p className="pg-sub">{T('album_sub')}</p>
                <div className="ap-prog" role="progressbar" aria-valuemin={0} aria-valuemax={c.total} aria-valuenow={c.got} aria-label={T('progress')}><i style={{ width: `${(c.got / c.total) * 100}%` }} /><span>{c.got} / {c.total}</span></div>
                <button type="button" className="al-card-btn" onClick={() => setCard(true)}><Emo e="🏅" />{T('card_make')}</button></div>
        </header>
        {card && <CardMaker onClose={() => setCard(false)} />}
        <div className={`al-daily${d.today ? ' got' : ''}`}>
            <div className="al-daily-sk">{d.today ? <Emo e={d.got[d.got.length - 1]} /> : <Emo e="🎁" />}</div>
            <div className="al-daily-t"><b>{T('daily')}</b><p>{d.today ? T('daily_got') : T('daily_wait')}</p></div>
            {!d.today && <button type="button" className="oj-btn oj-btn-go" onClick={() => go('library')}>{T('go_learn')}</button>}
        </div>
        {AREAS.map(a => { const got = a.lessons.filter(x => hasSticker(l[x.id])).length; const full = got === a.lessons.length;
            return <section key={a.id} className={`al-sec${full ? ' full' : ''}`}>
                <h2 className="al-h"><Emo e={a.ico} /><span>{LANG === 'ar' ? a.title : T(AT[a.id])}</span><em>{got}/{a.lessons.length}</em>{full && <span className="al-done"><Emo e="🏅" />{T('area_done')}</span>}</h2>
                <div className="al-grid">{a.lessons.map(x => <Sticker key={x.id} e={x.ico} on={hasSticker(l[x.id])} label={x.title} sound={sound} gold={l[x.id] === 3} />)}</div>
                {got < a.lessons.length && <button type="button" className="al-more" onClick={() => go(a.id)}>{T('continue')} ←</button>}
            </section>; })}
        <section className="al-sec"><h2 className="al-h"><Emo e="🎁" /><span>{T('surprise')}</span><em>{d.got.length}/{DAILY.length}</em></h2>
            <div className="al-grid">{DAILY.map(e => <Sticker key={e} e={e} on={d.got.includes(e)} label={T('daily')} sound={sound} />)}</div></section>
        <Passport sound={sound} />
        <section className="al-sec"><h2 className="al-h"><Emo e="🏆" /><span>{T('adv_stickers')}</span><em>{adv.filter(x => x.on).length}/{adv.length}</em></h2>
            <div className="al-grid">{adv.map(x => <Sticker key={x.t} e={x.e} on={x.on} label={x.t} sound={sound} gold={x.on} />)}</div></section>
        <p className="pg-note"><Stars n={3} /> {T('gold_note')}</p>
    </section>;
}

export function AlbumTeaser({ go }: { go: () => void }) {
    const c = stickerCount(); const d = dailyState(); const l = load().learn || {};
    const recent = [...AREAS.flatMap(a => a.lessons).filter(x => hasSticker(l[x.id])).map(x => x.ico), ...d.got].slice(-4);
    const show = recent.length ? recent : ['❔', '❔', '❔'];
    return <button type="button" className="al-teaser" onClick={go}>
        <span className="al-fan" aria-hidden="true">{show.map((e, i) => <span key={i} className="sk on" style={{ '--tilt': (i * 9 - 12) + 'deg' } as React.CSSProperties}>{e === '❔' ? <b>?</b> : <Emo e={e} />}</span>)}</span>
        <span className="al-tt"><b>{T('album')}</b><small>{c.got} / {c.total} · {d.today ? T('daily_got_s') : T('daily_wait_s')}</small></span>
        <span className="al-open">{T('open_album')}</span>
    </button>;
}
