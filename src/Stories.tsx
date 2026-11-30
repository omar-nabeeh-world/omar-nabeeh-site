import { Emo } from './Emo';
import React, { useState } from 'react';
import { Confetti, Nabeeh, Stars, tone } from './Game';
import { load, save } from './store';
import { cur } from './packs';

type Choice = { label: string; to: string };
type Node = { say: string; choices?: Choice[]; end?: { stars: number; lesson: string } };
type Story = { id: string; icon: string; title: string; skill: string; start: string; nodes: Record<string, Node> };

const STORIES_EG: Story[] = [
    {
        id: 'money', icon: '💰', title: 'المصروف الغامض', skill: 'الفلوس', start: 'a',
        nodes: {
            a: { say: 'عمر معاه ١٠٠ جنيه مصروف الشهر. نفسه في لعبة سعرها ٨٠ جنيه، وبعد أسبوع عيد ميلاد صاحبه سامي. عمر هيعمل إيه؟', choices: [
                { label: 'يشتري اللعبة دلوقتي', to: 'b1' }, { label: 'يحط جنب هدية سامي الأول، وبعدين يشوف', to: 'b2' }, { label: 'يستنى ويجمع أكتر', to: 'b3' }] },
            b1: { say: 'اشترى اللعبة وفضل ٢٠ جنيه. عيد ميلاد سامي بعد أسبوع وهدية بسيطة بـ٣٠ جنيه. دلوقتي؟', choices: [
                { label: 'يستلف من بابا', to: 'e1' }, { label: 'يعمل لسامي كارت بإيده ويرسم عليه', to: 'e2' }] },
            b2: { say: 'حط ٣٠ جنيه للهدية وفضل ٧٠. اللعبة بـ٨٠. ناقص ١٠ جنيه بس! الخطوة الجاية؟', choices: [
                { label: 'يستنى أسبوعين ويجمع ١٠ جنيه من مصروف الأسبوع', to: 'e3' }, { label: 'يقلل من هدية سامي عشان يلحق اللعبة', to: 'e4' }] },
            b3: { say: 'استنى. بعد أسبوع جاب هدية سامي بـ٣٠ وفضل ٧٠، وبعد أسبوع تاني اتجمّع ٨٠ بسهولة واشترى اللعبة.', choices: [{ label: 'كمّل', to: 'e3' }] },
            e1: { say: 'استلف من بابا ٣٠ جنيه واشترى هدية. المرة الجاية المصروف هيتخصم منه الدين.', end: { stars: 1, lesson: 'الاستلاف بيشيلك همّ بعدين. الأحسن تحسب قبل ما تشتري.' } },
            e2: { say: 'عمل كارت بالرسم ونبيه ساعده في الكتابة. سامي فرح جداً!', end: { stars: 2, lesson: 'الهدية الحلوة مش لازم تكون غالية. بس كان أحسن لو حسب الهدية قبل اللعبة.' } },
            e3: { say: 'جاب هدية سامي واشترى اللعبة من غير دين ولا زعل.', end: { stars: 3, lesson: 'الحل الذكي: خصّص للأهم الأول، واستنى الباقي. كده مفيش حد بيزعل.' } },
            e4: { say: 'اشترى اللعبة بس هدية سامي طلعت صغيرة وعمر حس بالإحراج.', end: { stars: 1, lesson: 'متقلّلش من حاجة وعدت بيها صاحبك عشان تلحق حاجة ليك.' } },
        },
    },
    {
        id: 'promise', icon: '🤝', title: 'وعد الأسبوع', skill: 'الوقت والوعود', start: 'a',
        nodes: {
            a: { say: 'عمر وعد سامي يذاكروا سوا ٥ العصر عشان امتحان بكرة. فجأة صحابه عزموه على ماتش كورة الساعة ٥ كمان!', choices: [
                { label: 'يروح الماتش ويبعت لسامي ينسى', to: 'b1' }, { label: 'يكلم سامي بصراحة ويقترح يغيّروا الميعاد', to: 'b2' }, { label: 'يقول للصحاب: بعد المذاكرة أجيلكم', to: 'b3' }] },
            b1: { say: 'سامي انتظره ومجاش. الامتحان تاني يوم صعب وسامي زعلان.', choices: [{ label: 'كمّل', to: 'e1' }] },
            b2: { say: 'سامي قال: ماشي نذاكر ٤ ونخلص قبل ٥. عمر اتحرج بس قلبه ارتاح.', choices: [{ label: 'كمّل', to: 'e2' }] },
            b3: { say: 'عمر راح لسامي في ميعاده، وذاكروا ساعة ونص. بعدها لحق آخر نص الماتش.', choices: [{ label: 'كمّل', to: 'e3' }] },
            e1: { say: 'عمر اعتذر لسامي تاني يوم.', end: { stars: 1, lesson: 'الوعد دين. لو لازم تلغيه، قول بدري وبصراحة مش بعد ما حد يستناك.' } },
            e2: { say: 'ذاكروا الساعة ٤ وخلصوا، وعمر لحق الماتش.', end: { stars: 3, lesson: 'لما يتزاحم وقتك، اتكلم بدري واتفقوا على حل. الصراحة بتحل أكتر من التهرب.' } },
            e3: { say: 'اتصرف صح مع صاحبه ومع نفسه.', end: { stars: 3, lesson: 'رتّب الأولويات: الأهم الأول، واللعب بعد كده بقلب مرتاح.' } },
        },
    },
    {
        id: 'online', icon: '🛡️', title: 'غريب على النت', skill: 'الأمان على النت', start: 'a',
        nodes: {
            a: { say: 'وإنت بتلعب أونلاين، واحد معرفوش بعتلك: "أنا لاعب محترف، قول لي اسمك الحقيقي ومدرستك وأعلمك الحركات السرية." إنت هتعمل إيه؟', choices: [
                { label: 'أقوله اسمي ومدرستي، بيعلّمني!', to: 'e1' }, { label: 'مش هرد، وأقول لماما أو بابا', to: 'b2' }, { label: 'أديله اسم مستعار بس', to: 'b3' }] },
            b2: { say: 'ماما بصت على المحادثة وقالت: ممتاز إنك قلتلي. واحنا هنبلّغ عن الحساب ده.', choices: [{ label: 'كمّل', to: 'e2' }] },
            b3: { say: 'قال لك: طيب كلمني على تطبيق تاني خاص. تعمل إيه؟', choices: [
                { label: 'أروح معاه، سري بينا', to: 'e1' }, { label: 'أقف وأقول لأهلي', to: 'e2' }] },
            e1: { say: 'ده مش صح. الشخص ده ممكن مايكونش اللي بيقول عليه.', end: { stars: 0, lesson: 'متقولش اسمك الحقيقي ولا مدرستك ولا عنوانك لحد أونلاين، ولو حد طلب منك سر اتكلم مع كبير.' } },
            e2: { say: 'قلت للأهل وبلّغتوا. إنت قلت صح!', end: { stars: 3, lesson: 'أي حد بيطلب بياناتك أو سر عن أهلك، قول لكبير تثق فيه فوراً. ده مش خيانة، ده ذكاء.' } },
        },
    },
];
export const STORIES: Story[] = cur(STORIES_EG);

export function StoriesPage({ sound, onHome }: { sound: boolean; onHome: () => void }) {
    const [open, setOpen] = useState<string | null>(null);
    const [done, setDone] = useState<Record<string, number>>(() => load().stories);
    if (open) {
        const st = STORIES.find(s => s.id === open)!;
        return <StoryPlayer story={st} sound={sound} onExit={() => setOpen(null)} onFinish={stars => {
            const next = { ...done, [st.id]: Math.max(done[st.id] || 0, stars) };
            setDone(next); save({ stories: next });
        }} />;
    }
    return <section className="st-page">
        <button type="button" className="oj-back" onClick={onHome}>← الرئيسية</button>
        <h1 className="pg-h">قصص الاختيارات</h1>
        <p className="pg-sub">اختار بنفسك وشوف إيه اللي هيحصل. مفيش إجابة واحدة، بس فيه اختيار أذكى.</p>
        <div className="st-list">
            {STORIES.map(s => <button key={s.id} type="button" className="st-card" onClick={() => { tone('tap', sound); setOpen(s.id); }}>
                <Emo e={s.icon} className="st-ico" />
                <span className="st-t">{s.title}</span>
                <span className="st-s">مهارة: {s.skill}</span>
                {done[s.id] !== undefined ? <Stars n={done[s.id]} /> : <span className="st-new">ابدأ</span>}
            </button>)}
        </div>
    </section>;
}

function StoryPlayer({ story, sound, onExit, onFinish }: { story: Story; sound: boolean; onExit: () => void; onFinish: (stars: number) => void }) {
    const [cur, setCur] = useState(story.start);
    const [path, setPath] = useState<string[]>([]);
    const node = story.nodes[cur];
    const go = (to: string) => {
        tone('tap', sound);
        const n = story.nodes[to];
        setPath(p => [...p, node.say]); setCur(to);
        if (n.end) { tone(n.end.stars >= 2 ? 'win' : 'oops', sound); onFinish(n.end.stars); }
    };
    const restart = () => { setCur(story.start); setPath([]); };
    return <section className="st-play">
        <button type="button" className="oj-back" onClick={onExit}>← القصص</button>
        <h1 className="pg-h">{story.icon} {story.title}</h1>
        <div className="st-row">
            <div className="st-nb"><Nabeeh mood={node.end ? (node.end.stars >= 2 ? 'happy' : 'oops') : 'think'} /></div>
            <div className="st-bubble" key={cur} role="status" aria-live="polite">{node.say}</div>
        </div>
        {node.choices && <div className="st-choices">{node.choices.map(c => <button key={c.label} type="button" className="st-choice" onClick={() => go(c.to)}>{c.label}</button>)}</div>}
        {node.end && <div className="st-end">
            {node.end.stars >= 2 && <Confetti />}
            <Stars n={node.end.stars} big />
            <p className="st-lesson"><b>الدرس:</b> {node.end.lesson}</p>
            <div className="oj-actions">
                <button type="button" className="oj-btn oj-btn-go" onClick={restart}>جرّب اختيار تاني ↺</button>
                <button type="button" className="oj-btn oj-btn-ghost" onClick={onExit}>باقي القصص</button>
            </div>
        </div>}
    </section>;
}
