// حلقات القناة: الفيديو بيتحمل من youtube-nocookie بس لما الطفل يدوس تشغيل، ومفيش تشغيل تلقائي.
// الحلقة مش بتظهر كمشغّل إلا بعد ميعاد نشرها (٧ مساءً بتوقيت القاهرة).
import React, { useState } from 'react';
export type Vid = { id: string; title: string; at: string; n?: number; level?: number };
export const VIDEOS: Vid[] = [
    { id: 'XPr6ao3YFaY', title: '٣ أوامر في دقيقتين', at: '2026-11-01T19:00:00+02:00' },
    { id: 'GMR464edIKU', title: 'if/else: الكود بيختار', at: '2026-11-01T19:00:00+02:00', n: 4, level: 4 },
    { id: 'g3XtVVUEN20', title: 'input: الكود بيسأل', at: '2026-11-01T19:00:00+02:00', n: 5, level: 5 },
    { id: 'EjVEO3t0p3U', title: 'list: الكود بيجمع', at: '2026-11-01T19:00:00+02:00', n: 6, level: 6 },
    { id: 'h4ZKJcg6IYQ', title: 'for و range: الكود بيكرر', at: '2026-11-30T19:00:00+02:00', level: 3 },
    { id: 'ijKVomBHF60', title: 'append: نزوّد عنصر للقايمة', at: '2026-12-01T19:00:00+02:00' },
    { id: 'UZS0WOmMaV4', title: 'while: كرر لحد ما', at: '2026-12-02T19:00:00+02:00' },
    { id: 'oG7mf2ILeGU', title: 'def: نعمل أمر بتاعنا', at: '2026-12-03T19:00:00+02:00' },
    { id: 'VFiO7n2894s', title: 'parameter: الأمر ياخد قيمة', at: '2026-12-04T19:00:00+02:00' },
    { id: 'AT8m3T_n1hs', title: 'len: نعدّ العناصر', at: '2026-12-05T19:00:00+02:00' },
    { id: 'mVcbW5sGXq0', title: 'return: الأمر يرجّع نتيجة', at: '2026-12-06T19:00:00+02:00' },
    { id: 'DoyAca7bdnA', title: 'dictionary: القاموس', at: '2026-12-07T19:00:00+02:00' },
    { id: 'pvG2Z25fMSE', title: 'for على قايمة', at: '2026-12-08T19:00:00+02:00' },
    { id: '2cZ5PkN_rJo', title: 'كويز: input و if', at: '2026-12-09T19:00:00+02:00' },
    { id: 'Xggh2bAnfEk', title: 'elif: أكتر من اختيار', at: '2026-12-10T19:00:00+02:00' },
    { id: '7RKxZcCxcQA', title: 'مراجعة: كل اللي اتعلمناه', at: '2026-12-11T19:00:00+02:00' },
    { id: 'XUf6XHyBfck', title: 'break: نوقف التكرار', at: '2026-12-12T19:00:00+02:00' },
];
export const live = (v: Vid) => Date.now() >= Date.parse(v.at);
export const levelVideo = (level: number) => VIDEOS.find(v => v.level === level && live(v));
export const yt = (id: string) => 'https://youtu.be/' + id;
const when = (v: Vid) => new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', timeZone: 'Africa/Cairo' }).format(new Date(v.at));
export function VideoEmbed({ v }: { v: Vid }) {
    const [open, setOpen] = useState(false);
    if (!live(v)) return <span className="st-s">بتنزل يوم {when(v)} ٧ مساءً</span>;
    if (open) return <><iframe title={v.title} style={{ width: '100%', aspectRatio: '16/9', border: 0, marginTop: 8 }} src={'https://www.youtube-nocookie.com/embed/' + v.id} allow="encrypted-media; picture-in-picture" allowFullScreen />
        <p className="pg-note" style={{ fontSize: 14 }}>بعد ما تدوس تشغيل، يوتيوب بتشتغل بشروطها. ومفيش تشغيل تلقائي.</p></>;
    return <div><button type="button" className="oj-btn oj-btn-go" style={{ marginTop: 8 }} onClick={() => setOpen(true)}>▶️ شغّل الحلقة هنا</button> <a href={yt(v.id)} target="_blank" rel="noopener noreferrer">أو افتحها على يوتيوب</a></div>;
}
