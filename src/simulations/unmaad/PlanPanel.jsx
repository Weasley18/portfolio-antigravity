import { useState } from 'react';
import { Eyebrow } from '../SimFrame';
import { LAST_YEAR, base, lakh, plan, stretch } from './plan';

const KNOBS = [
    { id: 'renew', label: 'Sponsors who renew', min: 0, max: 100, step: 5, show: (v) => `${v}%`, note: 'Assumed. Nobody recorded renewals.' },
    { id: 'intros', label: 'Warm introductions', min: 0, max: 80, step: 5, show: (v) => v, note: 'Assumed. Half of them win, which was observed.' },
    { id: 'collect', label: 'Paid before the festival', min: 50, max: 100, step: 1, show: (v) => `${v}%`, note: 'Assumed. The 2025 payments are simulated.' },
];

export default function PlanPanel() {
    const [a, setA] = useState(base);
    const p = plan(a);
    const most = Math.max(...p.streams.map((s) => s.cash), 1);
    const change = Math.round((p.collected / LAST_YEAR - 1) * 100);

    return (
        <div className="grid gap-8 p-5 @2xl:p-6 @4xl:grid-cols-2">
            <div>
                <div role="group" aria-label="Start from" className="mb-6 flex gap-2">
                    {[
                        ['Base case', base],
                        ['Stretch case', stretch],
                    ].map(([label, preset]) => (
                        <button key={label} type="button" aria-pressed={a === preset} onClick={() => setA(preset)} className={`min-h-[40px] rounded-full border px-4 text-sm font-medium ${a === preset ? 'border-transparent bg-ink text-bg' : 'border-border bg-bg-elevated hover:border-link'}`}>
                            {label}
                        </button>
                    ))}
                </div>
                <div className="space-y-5">
                    {KNOBS.map((k) => (
                        <div key={k.id}>
                            <label htmlFor={`plan-${k.id}`} className="flex items-baseline justify-between gap-3 font-medium">
                                {k.label} <span className="text-xl font-extrabold tracking-[-0.015em] tnum">{k.show(a[k.id])}</span>
                            </label>
                            <input id={`plan-${k.id}`} type="range" min={k.min} max={k.max} step={k.step} value={a[k.id]} onChange={(e) => setA({ ...a, [k.id]: Number(e.target.value) })} className="h-10 w-full cursor-pointer accent-[var(--accent)]" />
                            <p className="text-sm text-text-secondary">{k.note}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <div aria-live="polite" className="mb-5">
                    <p className="font-display text-6xl font-extrabold leading-none tracking-[-0.03em] tnum">{lakh(p.collected)}</p>
                    <p className="mt-1 text-text-secondary">
                        collected before the 2027 festival, {change >= 0 ? `${change}% above` : `${-change}% below`} the simulated {lakh(LAST_YEAR)} of 2025
                    </p>
                </div>
                <Eyebrow>Where it is signed</Eyebrow>
                <ul className="space-y-3">
                    {p.streams.map((s) => (
                        <li key={s.id} className="text-sm">
                            <span className="mb-1 flex justify-between gap-3">
                                {s.label} <span className="font-medium tnum">{lakh(s.cash)}</span>
                            </span>
                            <span className="block h-2.5 overflow-hidden rounded-full bg-bg-elevated" aria-hidden="true">
                                <span className="block h-full rounded-full bg-link" style={{ width: `${(s.cash / most) * 100}%` }} />
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
