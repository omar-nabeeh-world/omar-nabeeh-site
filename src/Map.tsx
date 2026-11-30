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

export function WorldMap({ places, go, sound, title, greet }: { places: Place[]; go: (p: string) => void; sound: boolean; title: string; greet: string; omar?: string }) {
    const lastP = load().lastPlace;
    const pick = (p: string) => { save({ lastPlace: p }); tone('tap', sound); go(p); };
    // نبيه بيكتب التحية حرف حرف (من غير حركة لو الجهاز طالب كده)
    const [shown, setShown] = useState(() => (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches ? greet : ''));
    useEffect(() => {
        if (shown === greet) return;
        let i = 0; const id = setInterval(() => { i++; setShown(greet.slice(0, i)); if (i >= greet.length) clearInterval(id); }, 45);
        return () => clearInterval(id);
    }, [greet]); // eslint-disable-line react-hooks/exhaustive-deps
    return <section className="wk">
        <div className="wk-scr"><span className="wk-nb" aria-hidden="true"><Nabeeh mood="happy" small /></span>
            <div className="wk-t"><h1 className="oj-h1">{title}</h1><p className="wk-g" aria-label={greet}><span aria-hidden="true">{shown}</span>&nbsp;</p>
                <div className="wk-leds" aria-hidden="true"><i /><i /><i /></div></div></div>
        <ul className="wk-grid">
            {places.map((pl, i) => <li key={pl.p}><button type="button" className={`wk-c k${i % 5}${i === 0 ? ' big' : ''}${pl.p === lastP ? ' is-here' : ''}`} onClick={() => pick(pl.p)}>
                <Emo e={pl.ico} /><b>{pl.t}</b><small>{pl.d}</small></button></li>)}
        </ul>
    </section>;
}
