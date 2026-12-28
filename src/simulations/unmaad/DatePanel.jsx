import { useState } from 'react';
import { Eyebrow } from '../SimFrame';
import { season } from './season';
import { lakh } from './plan';

const STOPS = [
    { date: '2025-02-15', label: '15 Feb', note: 'Two deals confirmed, and 12 qualified brands already waiting for someone to open one.' },
    { date: '2025-03-10', label: '10 Mar', note: 'One cold deal counts as confirmed today. It is withdrawn on 20 March, and this view has no way of knowing that.' },
    { date: '2025-03-20', label: '20 Mar', note: 'The cold deal is gone. The target rose from 20 to 28 on 15 March, so the gap is wider than it looks.' },
    { date: '2025-04-11', label: '11 Apr', note: 'The day before the festival. Every confirmed deal came from a warm introduction.' },
];
const index = (date) => season.findIndex((d) => d.date === date);
const nice = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const Bar = ({ label, value, of, tone, note }) => (
    <li className="grid grid-cols-[8.5rem_1fr_auto] items-center gap-3 py-2 text-sm">
        <span className="text-text-secondary">{label}</span>
        <span className="h-3 overflow-hidden rounded-full bg-bg-elevated" aria-hidden="true">
            <span className={`block h-full rounded-full ${tone}`} style={{ width: `${of ? (value / of) * 100 : 0}%` }} />
        </span>
        <span className="min-w-[4.5rem] text-right font-medium tnum">{note ?? value}</span>
    </li>
);

export default function DatePanel() {
    const [i, setI] = useState(index('2025-03-20'));
    const d = season[i];
    const stop = STOPS.find((s) => s.date === d.date);
    const behind = d.goal - d.confirmed;

    return (
        <div className="p-5 @2xl:p-6">
            <div className="mb-6">
                <label htmlFor="unmaad-date" className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-[1.7rem] font-extrabold leading-tight tracking-[-0.02em]">As of {nice(d.date)}</span>
                    <span className="text-sm text-text-secondary tnum">
                        {d.left} {d.left === 1 ? 'day' : 'days'} to the festival
                    </span>
                </label>
                <input id="unmaad-date" type="range" min={0} max={season.length - 1} value={i} onChange={(e) => setI(Number(e.target.value))} aria-valuetext={nice(d.date)} className="h-11 w-full cursor-pointer accent-[var(--accent)]" />
                <div role="group" aria-label="Jump to a date" className="mt-1 flex flex-wrap gap-2">
                    {STOPS.map((s) => (
                        <button key={s.date} type="button" aria-pressed={s.date === d.date} onClick={() => setI(index(s.date))} className={`min-h-[40px] rounded-full border px-4 text-sm font-medium ${s.date === d.date ? 'border-transparent bg-ink text-bg' : 'border-border bg-bg-elevated hover:border-link'}`}>
                            {s.label}
                        </button>
                    ))}
                </div>
            </div>
            <div className="grid gap-8 @4xl:grid-cols-2">
                <div>
                    <Eyebrow>Brands</Eyebrow>
                    <ul>
                        <Bar label="Contacted" value={d.contacted} of={180} tone="bg-link/60" />
                        <Bar label="Qualified" value={d.qualified} of={180} tone="bg-link" />
                        <Bar label="Confirmed" value={d.confirmed} of={180} tone="bg-ok" />
                        <Bar label="Qualified, no deal" value={d.leaked} of={180} tone="bg-accent" />
                    </ul>
                </div>
                <div>
                    <Eyebrow>Deals</Eyebrow>
                    <ul>
                        <Bar label="From warm" value={d.warm} of={33} tone="bg-ok" />
                        <Bar label="From cold" value={d.cold} of={33} tone="bg-ok" />
                        <Bar label="Still open" value={d.open} of={33} tone="bg-link" note={`${d.open} · ${lakh(d.openValue * 1000)}`} />
                        <Bar label="Stalled" value={d.stalled} of={33} tone="bg-accent" />
                    </ul>
                </div>
            </div>
            <div className="mt-5 rounded-lg border border-border bg-bg-elevated p-5" aria-live="polite">
                <p className="text-lg leading-relaxed">
                    <strong className="font-semibold tnum">
                        {d.confirmed} of {d.goal}
                    </strong>{' '}
                    deals confirmed, worth {lakh(d.value * 1000)}. {behind > 0 && d.left > 7 && `That needs ${d.perWeek} more each week.`} {d.left <= 7 && behind > 0 && `${behind} short, with no time left to close them.`}
                </p>
                {stop && <p className="mt-2 leading-relaxed text-text-secondary">{stop.note}</p>}
            </div>
        </div>
    );
}
