import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Eyebrow } from '../SimFrame';
import useStepper from '../useStepper';
import { answer, question, toolCalls } from './data';

export default function AskPanel() {
    const total = toolCalls.length + answer.length;
    const { step, running, run, reset } = useStepper(total, 650);
    const [focus, setFocus] = useState(null);
    const done = step >= total;
    const calls = toolCalls.slice(0, Math.max(0, step));
    const said = answer.slice(0, Math.max(0, step - toolCalls.length));

    return (
        <div className="grid gap-6 p-5 @2xl:p-6 @4xl:grid-cols-2">
            <div>
                <p className="mb-4 leading-relaxed">Before it answers, the model asks for tools, and the API runs them on your own data. The numbers in the reply come from those results, not from the model’s memory.</p>
                <p className="mb-4 ml-auto w-fit max-w-[22rem] rounded-lg bg-primary px-4 py-3 text-on-primary">{question}</p>
                <button type="button" className="btn-primary mb-4" onClick={() => (done ? (reset(), setFocus(null)) : run())} disabled={running}>
                    {done ? <RotateCcw size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />} {done ? 'Start over' : 'Ask'}
                </button>
                <div className="@4xl:min-h-[13rem]" aria-live="polite">
                    {said.length > 0 && (
                        <div className="rounded-lg border border-border bg-bg-elevated p-4 leading-relaxed">
                            {said.map((s, i) => (
                                <button
                                    key={s.text}
                                    type="button"
                                    onClick={() => setFocus(i)}
                                    onPointerEnter={(e) => e.pointerType === 'mouse' && setFocus(i)}
                                    onFocus={() => setFocus(i)}
                                    className={`inline rounded-sm text-left ${focus === i ? 'bg-tint underline decoration-link decoration-2 underline-offset-4' : ''}`}
                                >
                                    {s.text}{' '}
                                </button>
                            ))}
                        </div>
                    )}
                    {done && <p className="mt-3 text-sm text-text-secondary">Pick a sentence to see which tool result it came from.</p>}
                </div>
            </div>
            <div>
                <Eyebrow>Tools the model asked for</Eyebrow>
                <ol className="space-y-3">
                    {toolCalls.map((c, i) => {
                        const shown = i < calls.length;
                        const lit = focus !== null && answer[focus].uses.includes(c.id);
                        return (
                            <li key={c.id} className={`rounded-lg border p-4 transition-colors ${lit ? 'border-link bg-tint' : 'border-border bg-bg-elevated'} ${shown ? '' : 'opacity-45'}`}>
                                <p className="font-mono text-sm text-link">{c.name}</p>
                                {shown ? (
                                    <dl className="mt-2 space-y-1 text-sm">
                                        {c.rows.map(([k, v]) => (
                                            <div key={k} className="flex justify-between gap-4">
                                                <dt className="text-text-secondary">{k}</dt>
                                                <dd className="text-right tnum">{v}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                ) : (
                                    <p className="mt-1 text-sm text-text-secondary">Not called yet</p>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </div>
        </div>
    );
}
