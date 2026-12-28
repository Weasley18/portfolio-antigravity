import { useState } from 'react';
import { Eyebrow } from '../SimFrame';
import { inr, isolationForest, meanPlusTwoSigma, transactions } from './data';

const fallback = meanPlusTwoSigma(transactions);
const shopping = fallback.find((c) => c.category === 'Shopping');
const day = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 9);
const biggest = Math.max(...recent.map((t) => t.amount));

export default function AnomalyPanel() {
    const [up, setUp] = useState(true);
    const flagged = up ? isolationForest.flagged : fallback.flatMap((c) => c.flagged.map((t) => t.amount));
    const notes = up
        ? isolationForest.notes
        : [
              `Flags ${inr(1150)} at Riverside Grill, above the Food threshold of ${inr(fallback.find((c) => c.category === 'Food').threshold)}.`,
              `Misses ${inr(8499)} at Electrobay. One huge purchase stretches the average, and the Shopping threshold lands at ${inr(shopping.threshold)}.`,
              'Cruder, but it needs no model, and the app keeps working.',
          ];

    return (
        <div className="grid gap-6 p-5 @2xl:p-6 @4xl:grid-cols-[1.2fr_1fr]">
            <div>
                <Eyebrow>The nine latest of {transactions.length} expenses</Eyebrow>
                <ol className="divide-y divide-border rounded-lg border border-border bg-bg-elevated">
                    {recent.map((t) => {
                        const hit = flagged.includes(t.amount);
                        return (
                            <li key={t.date + t.merchant} className={`relative grid grid-cols-[3.5rem_1fr_auto] items-center gap-3 px-4 py-2.5 text-sm ${hit ? 'bg-accent-tint' : ''}`}>
                                <span className="font-mono text-xs text-text-secondary tnum">{day(t.date)}</span>
                                <span className="min-w-0">
                                    <span className="font-medium">{t.merchant}</span> <span className="text-text-secondary">{t.category}</span>
                                    <span className="mt-1 block h-1 rounded-full bg-bg-secondary" aria-hidden="true">
                                        <span className={`block h-full rounded-full ${hit ? 'bg-accent' : 'bg-link/60'}`} style={{ width: `${(t.amount / biggest) * 100}%` }} />
                                    </span>
                                </span>
                                <span className="text-right font-medium tnum">
                                    {inr(t.amount)}
                                    {hit && <span className="block font-mono text-xs font-normal text-accent">flagged</span>}
                                </span>
                            </li>
                        );
                    })}
                </ol>
            </div>
            <div className="flex flex-col gap-4">
                <p className="leading-relaxed">Spotting an odd expense is arithmetic, so no LLM is involved. A Python service does it, and the API has a plan for when that service is down.</p>
                <div role="group" aria-label="Python service" className="flex rounded-md border border-border bg-bg-elevated p-1">
                    {[
                        [true, 'Python service up'],
                        [false, 'Python service down'],
                    ].map(([v, label]) => (
                        <button key={label} type="button" aria-pressed={up === v} onClick={() => setUp(v)} className={`min-h-[40px] flex-1 rounded px-2 text-sm font-medium ${up === v ? 'bg-[#0e1317] text-white' : ''}`}>
                            {label}
                        </button>
                    ))}
                </div>
                <div aria-live="polite" className={`rounded-lg border border-l-[3px] border-border bg-bg-elevated p-5 ${up ? 'border-l-ok' : 'border-l-warn'}`}>
                    <p className="mb-3 font-display text-xl font-semibold tracking-tight">{up ? isolationForest.model : 'Fallback: average plus 2σ'}</p>
                    <ul className="space-y-2.5">
                        {notes.map((n) => (
                            <li key={n} className="text-sm leading-relaxed text-text-secondary">
                                {n}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
