import { useState } from 'react';
import { Eyebrow } from '../SimFrame';
import { inr, messages } from './data';
import { readSms } from './parseSms';

const OUTCOME = {
    parsed: { title: 'Read by the rules', cls: 'border-l-ok', text: 'text-ok' },
    rejected: { title: 'Skipped on purpose', cls: 'border-l-warn', text: 'text-warn' },
    fallback: { title: 'Handed to the LLM', cls: 'border-l-link', text: 'text-link' },
};

const Fields = ({ f }) => (
    <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-4 @lg:grid-cols-3">
        {[
            ['Type', f.type === 'EXPENSE' ? 'Expense' : 'Income'],
            ['Amount', inr(f.amount)],
            ['With', f.merchant],
            ['Account', f.account],
            ['Balance', f.balance === null ? 'Not given' : inr(f.balance)],
            ['Confidence', f.confidence.toFixed(2)],
        ].map(([k, v]) => (
            <div key={k}>
                <dt className="font-mono text-xs text-text-secondary">{k}</dt>
                <dd className="break-words font-medium tnum">{v}</dd>
            </div>
        ))}
    </dl>
);

export default function SmsPanel() {
    const [text, setText] = useState(messages[0].text);
    const sample = messages.find((m) => m.text === text);
    const { outcome, why, fields } = readSms(text);
    const o = OUTCOME[outcome];

    return (
        <div className="grid gap-6 p-5 @2xl:p-6 @4xl:grid-cols-2">
            <div>
                <p className="mb-4 leading-relaxed">In India, your bank texts you about every payment. FinSaathi reads those texts with plain rules first, because a wrong transaction is worse than a skipped one.</p>
                <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Sample messages">
                    {messages.map((m) => (
                        <button
                            key={m.id}
                            type="button"
                            aria-pressed={sample?.id === m.id}
                            onClick={() => setText(m.text)}
                            className={`min-h-[40px] rounded-md border px-3 text-sm font-medium transition-colors ${sample?.id === m.id ? 'border-link bg-tint' : 'border-border bg-bg-elevated hover:border-link'}`}
                        >
                            {m.label}
                        </button>
                    ))}
                </div>
                <label htmlFor="sms" className="mb-2 block font-mono text-xs text-text-secondary">
                    The message. Change it and see what happens.
                </label>
                <textarea
                    id="sms"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    maxLength={400}
                    rows={4}
                    spellCheck="false"
                    className="w-full resize-y rounded-lg border border-border bg-bg-secondary p-4 text-base leading-relaxed"
                />
            </div>
            <div aria-live="polite">
                <Eyebrow>What FinSaathi does with it</Eyebrow>
                <div className={`rounded-lg border border-l-[3px] border-border bg-bg-elevated p-5 ${o.cls}`}>
                    <p className={`font-display text-xl font-semibold tracking-tight ${o.text}`}>{o.title}</p>
                    {why && <p className="mt-1 leading-relaxed text-text-secondary">{why}</p>}
                    {fields && <Fields f={fields} />}
                    {outcome === 'fallback' &&
                        (sample?.llm ? (
                            <>
                                <Fields f={sample.llm} />
                                <p className="mt-4 text-sm text-text-secondary">A recorded reply. Anything the LLM reads is capped at 0.60 confidence.</p>
                            </>
                        ) : (
                            <p className="mt-3 text-sm text-text-secondary">There is no LLM on this page, so this is where the replay stops.</p>
                        ))}
                </div>
            </div>
        </div>
    );
}
