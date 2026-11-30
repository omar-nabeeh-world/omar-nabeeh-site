import React, { useEffect, useState } from 'react';
import { Emo } from './Emo';
import { Nabeeh, tone } from './Game';
import { load, save } from './store';

type Pt = [number, number];
export type Place = { p: string; ico: string; t: string; d: string };

// منحنى ناعم بيعدي على كل النقط (Catmull-Rom)
export function smooth(pts: Pt[], closed = false): string {
    const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
    let d = `M${P[1][0]} ${P[1][1]}`;
    for (let i = 1; i < P.length - 2; i++) {
        const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
        d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
    }
    return d + (closed ? 'Z' : '');
}

const LAYOUT = {
    wide: {
        w: 1000, h: 580,
        pts: [[115, 440], [255, 300], [405, 440], [525, 255], [655, 430], [770, 270], [890, 420], [880, 150]] as Pt[],
        island: [[40, 420], [80, 300], [190, 215], [330, 190], [470, 120], [620, 135], [760, 175], [900, 85], [975, 220], [950, 360], [965, 470], [820, 500], [620, 490], [430, 505], [250, 498], [90, 490]] as Pt[],
        deco: [['🌴', 52, 330, 64], ['🌴', 952, 300, 58], ['🌳', 640, 175, 50], ['⛵', 690, 45, 56], ['🐬', 520, 548, 50], ['🐚', 300, 520, 34], ['🦀', 790, 525, 38]] as [string, number, number, number][],
    },
    tall: {
        w: 400, h: 1010,
        pts: [[110, 230], [290, 330], [110, 430], [290, 530], [110, 630], [290, 730], [110, 830], [290, 930]] as Pt[],
        island: [[200, 160], [330, 185], [385, 300], [350, 450], [385, 600], [350, 760], [385, 900], [300, 990], [150, 995], [25, 920], [50, 760], [18, 600], [55, 450], [22, 300], [80, 195]] as Pt[],
        deco: [['🌴', 335, 225, 50], ['🌴', 62, 535, 46], ['🌳', 338, 835, 44], ['🐬', 360, 135, 40], ['🦀', 210, 985, 32]] as [string, number, number, number][],
    },
};

export function WorldMap({ places, go, sound, title, greet, omar }: { places: Place[]; go: (p: string) => void; sound: boolean; title: string; greet: string; omar?: string }) {
    const mq = '(max-width: 700px)';
    const [tall, setTall] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(mq).matches);
    useEffect(() => { const m = matchMedia(mq); const f = () => setTall(m.matches); m.addEventListener?.('change', f); return () => m.removeEventListener?.('change', f); }, []);
    const B = tall ? LAYOUT.tall : LAYOUT.wide;
    // في العربي الطريق بيبدأ من اليمين
    const rtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
    const fx = (x: number) => (rtl ? B.w - x : x);
    const L = { ...B, pts: B.pts.map(([x, y]) => [fx(x), y] as Pt), island: B.island.map(([x, y]) => [fx(x), y] as Pt), deco: B.deco.map(([e, x, y, s]) => [e, fx(x), y, s] as [string, number, number, number]) };
    const lastP = load().lastPlace;
    const last = Math.max(0, places.findIndex(x => x.p === lastP));
    const pos = ([x, y]: Pt): React.CSSProperties => ({ left: `${(x / L.w) * 100}%`, top: `${(y / L.h) * 100}%` });
    const pick = (p: string) => { save({ lastPlace: p }); tone('tap', sound); go(p); };
    const road = smooth(L.pts);
    const isl = smooth(L.island, true);
    return <section className={`wm ${tall ? 'is-tall' : 'is-wide'}`} style={{ aspectRatio: `${L.w} / ${L.h}` }}>
        <svg className="wm-bg" viewBox={`0 0 ${L.w} ${L.h}`} aria-hidden="true" focusable="false">
            <defs>
                <linearGradient id="wmSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--sea1)' }} /><stop offset="1" style={{ stopColor: 'var(--sea2)' }} /></linearGradient>
                <radialGradient id="wmGrass" cx=".5" cy=".4" r=".7"><stop offset="0" style={{ stopColor: 'var(--grass1)' }} /><stop offset="1" style={{ stopColor: 'var(--grass2)' }} /></radialGradient>
                <pattern id="wmWave" width="80" height="40" patternUnits="userSpaceOnUse"><path d="M0 20 Q20 10 40 20 T80 20" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" strokeLinecap="round" /></pattern>
            </defs>
            <rect width={L.w} height={L.h} fill="url(#wmSea)" />
            <rect className="wm-waves" width={L.w} height={L.h} fill="url(#wmWave)" />
            <path d={isl} fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="46" strokeLinejoin="round" className="wm-foam" />
            <path d={isl} fill="var(--sand)" stroke="var(--sand)" strokeWidth="30" strokeLinejoin="round" />
            <path d={isl} fill="url(#wmGrass)" />
            <path d={road} fill="none" stroke="var(--road-edge)" strokeWidth="30" strokeLinecap="round" />
            <path d={road} fill="none" stroke="var(--road)" strokeWidth="22" strokeLinecap="round" />
            <path d={road} fill="none" stroke="var(--road-dash)" strokeWidth="4" strokeDasharray="2 16" strokeLinecap="round" className="wm-dash" />
        </svg>
        <div className="wm-cloud c1" aria-hidden="true" /><div className="wm-cloud c2" aria-hidden="true" /><div className="wm-cloud c3" aria-hidden="true" />
        {L.deco.map(([e, x, y, s], i) => <Emo key={i} e={e} className={`wm-deco d${i}`} style={{ ...pos([x, y]), width: `${(s / L.w) * 100}%` }} />)}
        <div className="wm-title">{greet.includes('نبيه') ? <span className="wm-omar wm-nbface" aria-hidden="true"><Nabeeh small /></span> : omar && <img className="wm-omar" src={omar} alt="عمر" />}<div><h1 className="oj-h1">{title}</h1><p className="wm-greet">{greet}</p></div></div>
        {places.map((pl, i) => <button key={pl.p} type="button" className={`wm-place${i === last ? ' is-here' : ''}`} style={pos(L.pts[i])} onClick={() => pick(pl.p)}>
            <span className="wm-pad"><Emo e={pl.ico} /></span>
            <span className="wm-label"><b>{pl.t}</b>{!tall && <small>{pl.d}</small>}</span>
        </button>)}
        <div className="wm-nb" style={pos([L.pts[last][0] + (L.pts[last][0] < L.w / 2 ? 1 : -1) * (tall ? 82 : 92), L.pts[last][1] + (tall ? -8 : 4)])} aria-hidden="true"><Nabeeh mood="happy" small /></div>
    </section>;
}
