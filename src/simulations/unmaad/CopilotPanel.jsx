import { useState } from 'react';
import { Eyebrow } from '../SimFrame';
import { answers } from './answers';

export default function CopilotPanel() {
    const [id, setId] = useState('behind');
    const a = answers.find((x) => x.id === id);

    return (
        <div className="grid gap-6 p-5 @2xl:p-6 @4xl:grid-cols-[1fr_1.3fr]">
            <div>
                <Eyebrow>Ask it</Eyebrow>
                <div className="grid gap-2">
                    {answers.map((x) => (
                        <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className={`min-h-[48px] rounded-md border px-4 py-2.5 text-left font-medium transition-colors ${x.id === id ? 'border-accent bg-accent-tint' : 'border-border bg-bg-elevated hover:border-link'}`}>
                            {x.q}
                        </button>
                    ))}
                </div>
            </div>
            <div aria-live="polite" className={`rounded-lg border border-l-[3px] border-border bg-bg-elevated p-5 @2xl:p-6 ${a.missing ? 'border-l-warn' : 'border-l-ok'}`}>
                <p className="mb-3 font-mono text-xs text-text-secondary">as of {a.asOf}</p>
                <p className="text-lg leading-relaxed">{a.a}</p>
                {a.missing ? (
                    <p className="mt-4 leading-relaxed text-text-secondary">
                        <strong className="font-semibold text-text-primary">What is missing:</strong> {a.missing}
                    </p>
                ) : (
                    <>
                        <Eyebrow className="mt-5">Evidence</Eyebrow>
                        <ul className="flex flex-wrap gap-2">
                            {a.evidence.map((e) => (
                                <li key={e} className="rounded-md border border-border bg-bg-secondary px-3 py-1.5 font-mono text-xs">
                                    {e}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-3 text-sm text-text-secondary">Sample size: {a.sample} deals.</p>
                    </>
                )}
            </div>
        </div>
    );
}
