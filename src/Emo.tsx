import React, { useState } from 'react';

// إيموجي ثلاثي الأبعاد من Fluent Emoji (محفوظ في /emoji)، ولو مش موجود بيرجع للإيموجي العادي
export const emoKey = (e: string) => [...e].map(c => c.codePointAt(0)!.toString(16)).filter(h => h !== 'fe0f').join('-');

export function Emo({ e, className = '', style }: { e: string; className?: string; style?: React.CSSProperties }) {
    const [bad, setBad] = useState(() => /[\u{1F1E6}-\u{1F1FF}]/u.test(e)); // الأعلام مش موجودة في Fluent
    return <span className={`emo ${className}`} style={style} aria-hidden="true">
        {bad ? <span className="emo-txt">{e}</span> : <img src={`/emoji/${emoKey(e)}.webp`} alt="" decoding="async" draggable={false} onError={() => setBad(true)} />}
    </span>;
}

// قراءة بصوت عالي من المتصفح (لو متاح)
export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
export function speak(text: string, lang: string) {
    try {
        const s = window.speechSynthesis; s.cancel();
        const u = new SpeechSynthesisUtterance(text.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ''));
        const want = lang === 'ar' ? 'ar' : lang;
        const v = s.getVoices().find(x => x.lang.toLowerCase().startsWith(want));
        if (v) u.voice = v;
        u.lang = lang === 'ar' ? 'ar-EG' : lang; u.rate = 0.95;
        s.speak(u);
    } catch { /* optional */ }
}
export function hush() { try { window.speechSynthesis?.cancel(); } catch { /* */ } }
