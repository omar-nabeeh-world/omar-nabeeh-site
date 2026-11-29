import React, { useEffect, useRef, useState } from 'react';
import { Emo, emoKey } from './Emo';
import { AREAS } from './content';
import { HOME } from './challenges';
import { stickerCount, hasSticker } from './Album';
import { dailyState, load, save, WEEK } from './store';
import { T } from './i18n';
import omarImg from './photos/omar.jpg';

const SITE = 'https://omar-nabeeh.pages.dev';
const FONT = "'Baloo Bhaijaan 2', system-ui, sans-serif";

function weekData() {
    const s = load(); const since = Date.now() - WEEK; const when = s.when || {}; const l = s.learn || {}; const home = s.homeDone || {};
    const areas = AREAS.map(a => ({ a, done: a.lessons.filter(x => (when[x.id] || 0) >= since) })).filter(x => x.done.length);
    const lessons = areas.flatMap(x => x.done).sort((p, q) => (when[q.id] || 0) - (when[p.id] || 0));
    return {
        areas, lessons,
        stickers: lessons.filter(x => hasSticker(l[x.id])).length,
        homeDone: Object.values(home).filter(t => t >= since).length,
        homeLeft: lessons.filter(x => HOME[x.id] && !home[x.id]).slice(0, 3),
        ask: lessons.slice(0, 3),
    };
}

function KidName({ name, setName }: { name: string; setName: (s: string) => void }) {
    return <label className="wk-name"><span><Emo e="✏️" />{T('kid_name')}</span>
        <input value={name} maxLength={20} placeholder={T('kid_ph')} onChange={e => { setName(e.target.value); save({ kid: e.target.value.trim() }); }} />
        <small>{T('kid_note')}</small></label>;
}

export function WeekPage({ onHome, go }: { onHome: () => void; go: (p: string) => void }) {
    const [name, setName] = useState(() => load().kid || '');
    const w = weekData(); const who = name.trim() || T('kid_default');
    const [card, setCard] = useState(false);
    const text = [
        `📊 ${T('wk_title')}: ${who}`,
        `📚 ${w.lessons.length} ${T('wk_lessons')} · 🏅 ${w.stickers} ${T('wk_stickers')} · 🏠 ${w.homeDone} ${T('wk_home')}`,
        w.areas.length ? '✅ ' + w.areas.map(x => x.a.title).join('، ') : '',
        w.ask.length ? `\n💬 ${T('wk_ask')}:\n` + w.ask.map(x => '• ' + x.q).join('\n') : '',
        `\n${T('kicker')}: ${SITE}`,
    ].filter(Boolean).join('\n');
    const share = async () => {
        try { if (navigator.share) { await navigator.share({ text }); return; } } catch { return; }
        window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
    };
    return <section className="pz-page wk-page">
        <button type="button" className="oj-back" onClick={onHome}>{T('back_home')}</button>
        <header className="wk-head">
            <Emo e="📊" className="wk-ico" />
            <div><h1 className="pg-h">{T('wk_title')}</h1><p className="pg-sub">{T('wk_sub')}</p></div>
        </header>
        <KidName name={name} setName={setName} />
        <div className="wk-stats">
            {[['📚', w.lessons.length, T('wk_lessons')], ['🏅', w.stickers, T('wk_stickers')], ['🏠', w.homeDone, T('wk_home')]].map(([e, n, t]) =>
                <div key={t as string} className="wk-stat"><Emo e={e as string} /><b>{n as number}</b><span>{t as string}</span></div>)}
        </div>
        {w.lessons.length === 0 ? <div className="wk-empty"><Emo e="🌱" className="wk-empty-ico" /><p>{T('wk_empty')}</p><button type="button" className="oj-btn oj-btn-go" onClick={() => go('library')}>{T('go_learn')}</button></div> : <>
            <section className="wk-sec"><h2 className="wk-h"><Emo e="✅" />{T('wk_learned')}</h2>
                <ul className="wk-areas">{w.areas.map(({ a, done }) => <li key={a.id}><Emo e={a.ico} /><div><b>{a.title}</b><span>{done.map(x => x.title).join('، ')}</span></div></li>)}</ul></section>
            <section className="wk-sec"><h2 className="wk-h"><Emo e="💬" />{T('wk_ask')}</h2>
                <ol className="wk-ask">{w.ask.map(x => <li key={x.id}><p>{x.q}</p><details><summary>{T('wk_answer')}</summary><p><b>✔ {x.opts[x.a]}</b><br />{x.why}</p></details></li>)}</ol></section>
            {w.homeLeft.length > 0 && <section className="wk-sec"><h2 className="wk-h"><Emo e="🏠" />{T('wk_todo')}</h2>
                <ul className="wk-todo">{w.homeLeft.map(x => <li key={x.id}><Emo e={x.ico} /><span>{HOME[x.id]}</span></li>)}</ul></section>}
        </>}
        <div className="wk-actions no-print">
            <button type="button" className="oj-btn oj-btn-go" onClick={share}><Emo e="💬" />{T('wk_share')}</button>
            <button type="button" className="oj-btn" onClick={() => setCard(true)}><Emo e="🏅" />{T('card_make')}</button>
            <button type="button" className="oj-btn" onClick={() => window.print()}><Emo e="🖨️" />{T('print')}</button>
        </div>
        <p className="pg-note"><Emo e="🔒" /> {T('wk_privacy')}</p>
        {card && <CardMaker onClose={() => setCard(false)} />}
    </section>;
}

const img = (src: string) => new Promise<HTMLImageElement | null>(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

async function drawCard(cv: HTMLCanvasElement, who: string) {
    const S = 1080; cv.width = S; cv.height = S; const c = cv.getContext('2d')!;
    try { await Promise.all([document.fonts.load(`800 80px ${FONT}`, 'عمر'), document.fonts.load(`600 40px ${FONT}`, 'عمر')]); } catch { /* fallback font */ }
    const s = load(); const l = s.learn || {}; const cnt = stickerCount(); const d = dailyState(); const w = weekData();
    // سما وبحر
    const g = c.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#7fd3ef'); g.addColorStop(.62, '#bdeaf6'); g.addColorStop(.62, '#2bb3c8'); g.addColorStop(1, '#14808f');
    c.fillStyle = g; c.fillRect(0, 0, S, S);
    c.fillStyle = 'rgba(255,214,90,.9)'; c.beginPath(); c.arc(150, 150, 90, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.85)'; [[800, 120, 60], [870, 110, 46], [740, 130, 44]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); });
    c.fillStyle = 'rgba(255,255,255,.25)'; for (let x = 0; x < S; x += 90) { c.beginPath(); c.arc(x + 45, 700, 40, Math.PI, 0); c.fill(); }
    // الكارت
    const rr = (x: number, y: number, w2: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w2, h, r); };
    c.shadowColor = 'rgba(0,40,60,.3)'; c.shadowBlur = 40; c.shadowOffsetY = 14; c.fillStyle = '#fffaf0'; rr(90, 230, 900, 720, 56); c.fill();
    c.shadowColor = 'transparent';
    c.direction = 'rtl'; c.textAlign = 'center'; c.fillStyle = '#12525b';
    c.font = `700 44px ${FONT}`; c.fillText(T('card_hero'), S / 2, 320);
    c.font = `800 92px ${FONT}`; c.fillStyle = '#e07b00'; c.fillText(who, S / 2, 420, 820);
    c.font = `800 150px ${FONT}`; c.fillStyle = '#12525b'; c.fillText(String(cnt.got), S / 2, 585);
    c.font = `700 46px ${FONT}`; c.fillText(T('card_stickers'), S / 2, 650);
    // ملصقات
    const all = AREAS.flatMap(a => a.lessons).filter(x => hasSticker(l[x.id])).map(x => x.ico);
    const icons = [...all.slice(-5), ...d.got.slice(-3)].slice(-7); const show = icons.length ? icons : ['⭐', '📚', '🎁'];
    const ims = await Promise.all(show.map(e => img(`/emoji/${emoKey(e)}.webp`))); const sz = 96, gap = 18, tw = show.length * sz + (show.length - 1) * gap; let x0 = S / 2 - tw / 2;
    ims.forEach((im, i) => { const x = x0 + i * (sz + gap), y = 690; c.fillStyle = '#fff'; c.beginPath(); c.arc(x + sz / 2, y + sz / 2, sz / 2 + 8, 0, 7); c.fill(); c.strokeStyle = '#f0e4c8'; c.lineWidth = 4; c.stroke(); if (im) c.drawImage(im, x + 10, y + 10, sz - 20, sz - 20); });
    c.font = `600 36px ${FONT}`; c.fillStyle = '#5e6b74';
    c.fillText(`${w.lessons.length} ${T('wk_lessons')} ${T('card_week')}`, S / 2, 880, 820);
    // الشعار والرابط
    const om = await img(omarImg); if (om) { c.save(); c.beginPath(); c.arc(170, 880, 62, 0, 7); c.clip(); c.drawImage(om, 108, 818, 124, 124); c.restore(); c.strokeStyle = '#ffc933'; c.lineWidth = 8; c.beginPath(); c.arc(170, 880, 62, 0, 7); c.stroke(); }
    c.fillStyle = '#fff'; c.font = `800 46px ${FONT}`; c.fillText(T('kicker'), S / 2, 1015);
    c.font = `600 32px ${FONT}`; c.direction = 'ltr'; c.fillText('omar-nabeeh.pages.dev', S / 2, 1058);
}

export function CardMaker({ onClose }: { onClose: () => void }) {
    const ref = useRef<HTMLCanvasElement>(null); const [url, setUrl] = useState(''); const [name, setName] = useState(() => load().kid || '');
    useEffect(() => { let off = false; const cv = ref.current!; drawCard(cv, name.trim() || T('kid_default')).then(() => { if (!off) setUrl(cv.toDataURL('image/png')); }); return () => { off = true; }; }, [name]);
    useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
    const share = async () => {
        const blob: Blob | null = await new Promise(r => ref.current!.toBlob(r, 'image/png')); if (!blob) return;
        const file = new File([blob], 'omar-nabeeh.png', { type: 'image/png' });
        try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text: `${T('card_share_t')} ${SITE}` }); return; } } catch { return; }
        const a = document.createElement('a'); a.href = url; a.download = 'omar-nabeeh.png'; a.click();
    };
    return <div className="cm-back" role="dialog" aria-modal="true" aria-label={T('card_make')} onClick={e => e.target === e.currentTarget && onClose()}>
        <div className="cm-box">
            <button type="button" className="cm-x" onClick={onClose} aria-label={T('close')}>✕</button>
            <h2 className="pg-h sm"><Emo e="🏅" />{T('card_make')}</h2>
            <KidName name={name} setName={setName} />
            <canvas ref={ref} hidden />
            {url ? <img className="cm-img" src={url} alt={T('card_make')} /> : <div className="cm-img cm-wait" />}
            <div className="cm-actions">
                <button type="button" className="oj-btn oj-btn-go" onClick={share} disabled={!url}><Emo e="📤" />{T('card_share')}</button>
                <a className="oj-btn" href={url || undefined} download="omar-nabeeh.png"><Emo e="⬇️" />{T('card_dl')}</a>
            </div>
        </div>
    </div>;
}
