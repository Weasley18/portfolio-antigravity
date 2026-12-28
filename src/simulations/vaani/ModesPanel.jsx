import { useState } from 'react';
import { Eyebrow } from '../SimFrame';
import { specimens } from './specimens';

const MODES = [
    { id: 'codemix', label: 'Code-mixed', note: 'Each word in the script it belongs to. This is the default.' },
    { id: 'transcribe', label: 'Original script', note: 'Everything in the script of the language being spoken.' },
    { id: 'translit', label: 'Romanized', note: 'The same words in English letters, the way people text.' },
    { id: 'translate', label: 'In English', note: 'Translated, not transcribed.' },
    { id: 'verbatim', label: 'Verbatim', note: 'As it was said, with numbers written out and nothing tidied.' },
];

export default function ModesPanel() {
    const [lang, setLang] = useState('hi-IN');
    const [mode, setMode] = useState('codemix');
    const s = specimens.find((x) => x.id === lang);
    const m = MODES.find((x) => x.id === mode);
    const latin = mode === 'translit' || mode === 'translate';

    return (
        <div className="p-5 @2xl:p-6">
            <Eyebrow>Someone says this in</Eyebrow>
            <div role="group" aria-label="Language" className="mb-6 flex flex-wrap gap-2">
                {specimens.map((x) => (
                    <button key={x.id} type="button" aria-pressed={x.id === lang} onClick={() => setLang(x.id)} className={`min-h-[40px] rounded-full border px-4 text-sm font-medium transition-colors ${x.id === lang ? 'border-transparent bg-[#0e1317] text-white' : 'border-border bg-bg-elevated hover:border-link'}`}>
                        {x.name}
                    </button>
                ))}
            </div>
            <div aria-live="polite" className="flex min-h-[11rem] items-center rounded-lg border border-border bg-bg-elevated p-6">
                <p dir="auto" lang={mode === 'translate' ? 'en' : latin ? undefined : lang} className="w-full text-2xl leading-relaxed @2xl:text-3xl @2xl:leading-relaxed">
                    {s[mode]}
                </p>
            </div>
            <div role="group" aria-label="Writing mode" className="mt-4 grid gap-2 @xl:grid-cols-5">
                {MODES.map((x) => (
                    <button key={x.id} type="button" aria-pressed={x.id === mode} onClick={() => setMode(x.id)} className={`min-h-[44px] rounded-md border px-3 text-sm font-semibold transition-colors ${x.id === mode ? 'border-accent bg-accent-tint text-accent' : 'border-border bg-bg-elevated hover:border-link'}`}>
                        {x.label}
                    </button>
                ))}
            </div>
            <p className="mt-4 text-text-secondary">{m.note}</p>
        </div>
    );
}
