import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, Mail, Minus, Pencil, X } from 'lucide-react';
import { checkFit, summaryText } from '../../lib/fit/match';
import { MAX_CHARS } from '../../lib/fit/parse';
import { sampleJobs } from '../../data/sampleJobs';
import { LEVEL_LABEL } from '../../data/evidence';
import { personalInfo } from '../../data/personalInfo';
import { buttonClass } from '../../lib/buttonClass';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const STATE = {
    evidence: { label: 'Evidence', Icon: Check, text: 'text-ok', mark: 'decoration-ok', edge: 'border-l-ok' },
    partial: { label: 'Partial', Icon: Minus, text: 'text-warn', mark: 'decoration-warn', edge: 'border-l-warn' },
    none: { label: 'No evidence', Icon: X, text: 'text-accent', mark: 'decoration-accent', edge: 'border-l-accent' },
};

const StateTag = ({ state }) => {
    const { label, Icon, text } = STATE[state];
    return (
        <span className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-xs ${text}`}>
            <Icon size={14} aria-hidden="true" /> {label}
        </span>
    );
};

/** The pasted text with every requirement that was read marked in place. */
const Annotated = ({ text, results, active, onActive }) => {
    const parts = [];
    let at = 0;
    results
        .filter((r) => !r.synthetic)
        .forEach((r) => {
            if (r.start > at) parts.push(<span key={`t${at}`}>{text.slice(at, r.start)}</span>);
            parts.push(
                // A link, not a button, because links wrap with the text around them
                <a
                    key={r.id}
                    href={`#result-${r.id}`}
                    onClick={(e) => {
                        e.preventDefault();
                        onActive(r.id, true);
                    }}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && onActive(r.id)}
                    onFocus={() => onActive(r.id)}
                    aria-label={`${r.text}: ${STATE[r.state].label}. Show the result.`}
                    className={`rounded-sm text-ink underline decoration-2 underline-offset-4 ${STATE[r.state].mark} ${active === r.id ? 'bg-tint' : ''}`}
                >
                    {text.slice(r.start, r.end)}
                </a>,
            );
            at = r.end;
        });
    parts.push(<span key="end">{text.slice(at)}</span>);
    return <div className="whitespace-pre-wrap break-words text-[15px] leading-[1.9] text-muted">{parts}</div>;
};

const Result = ({ r, active, onActive }) => (
    <li
        id={`result-${r.id}`}
        onPointerEnter={(e) => e.pointerType === 'mouse' && onActive(r.id)}
        className={`scroll-mt-28 border-b border-l-[3px] border-b-border py-4 pl-4 pr-3 transition-colors last:border-b-0 ${STATE[r.state].edge} ${active ? 'bg-tint' : ''}`}
    >
        <div className="flex items-start justify-between gap-4">
            <p className="font-medium leading-snug">{r.text}</p>
            <StateTag state={r.state} />
        </div>
        {!r.must && <p className="mt-0.5 font-mono text-xs text-muted">nice to have</p>}
        {r.note && <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.note}</p>}
        {r.found.length > 0 && (
            <ul className="mt-2.5 space-y-1.5">
                {r.found.map((e) => (
                    <li key={e.id} className="text-sm leading-snug">
                        <Link to={e.source.path} onFocus={() => onActive(r.id)} className="text-link underline-offset-4 hover:underline">
                            {e.claim}
                        </Link>{' '}
                        <span className="whitespace-nowrap font-mono text-xs text-muted">
                            {LEVEL_LABEL[e.level]} · {e.source.label}
                        </span>
                    </li>
                ))}
            </ul>
        )}
    </li>
);

export default function FitCheck() {
    const reduced = usePrefersReducedMotion();
    const [draft, setDraft] = useState('');
    const [text, setText] = useState(null);
    const [active, setActive] = useState(null);
    const [copied, setCopied] = useState(false);
    const heading = useRef(null);
    const area = useRef(null);
    const fit = useMemo(() => (text === null ? null : checkFit(text)), [text]);
    const showResults = fit?.enough;

    const check = (value) => {
        setDraft(value);
        setText(value);
        setActive(null);
        setCopied(false);
        requestAnimationFrame(() => heading.current?.focus({ preventScroll: false }));
    };
    const edit = () => {
        setText(null);
        requestAnimationFrame(() => area.current?.focus());
    };
    const activate = (id, scroll) => {
        setActive(id);
        if (scroll) document.getElementById(`result-${id}`)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    };
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(summaryText(fit));
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    if (!showResults) {
        return (
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    check(draft);
                }}
                className="overflow-hidden rounded-lg border border-border bg-card"
            >
                <div className="flex flex-wrap items-center gap-2 border-b border-border bg-surface px-4 py-3">
                    <span className="mr-1 text-sm text-muted">No job description handy? Try one:</span>
                    {sampleJobs.map((s) => (
                        <button key={s.id} type="button" onClick={() => check(s.text)} className="min-h-[36px] rounded-md border border-border bg-card px-3 text-sm transition-colors hover:border-link hover:text-link">
                            {s.label}
                        </button>
                    ))}
                </div>
                <label htmlFor="jd" className="sr-only">
                    Job description
                </label>
                <textarea
                    id="jd"
                    ref={area}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={MAX_CHARS}
                    rows={13}
                    placeholder="Paste the job description here"
                    className="block w-full resize-y bg-transparent p-5 text-base leading-relaxed outline-none placeholder:text-muted focus-visible:shadow-[inset_0_0_0_2px_var(--link)]"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3">
                    <p ref={heading} tabIndex={-1} role="status" className="text-sm text-muted outline-none">
                        {fit && !fit.enough ? (
                            <span className="text-warn">
                                {fit.requirements.length ? `I could only read ${fit.requirements.length} requirement${fit.requirements.length > 1 ? 's' : ''} in that.` : 'I could not find any requirements in that.'} Paste the full description, with its list
                                of requirements.
                            </span>
                        ) : (
                            'It stays in your browser.'
                        )}
                    </p>
                    <button type="submit" disabled={!draft.trim()} className={`${buttonClass('solid')} disabled:opacity-45`}>
                        Check the fit
                    </button>
                </div>
            </form>
        );
    }

    const { counts } = fit;
    return (
        <div>
            {fit.injection && (
                <div className="mb-5 rounded-lg border border-border border-l-[3px] border-l-warn bg-card p-5">
                    <p className="mb-1 font-display text-lg font-semibold tracking-tight">Nice try.</p>
                    <p className="text-sm leading-relaxed text-muted">
                        I skipped “{fit.injection}”. This matcher is a lookup, so there is no prompt to inject.{' '}
                        <Link to="/work/hirelens#try-it" className="text-link underline underline-offset-4">
                            HireLens
                        </Link>{' '}
                        is the one that had to be hardened, and you can attack it there.
                    </p>
                </div>
            )}

            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 ref={heading} tabIndex={-1} className="font-display text-2xl font-semibold tracking-tight outline-none md:text-3xl">
                        Evidence for {counts.evidence} of {counts.total} requirements
                    </h2>
                    <p className="mt-1 text-muted">
                        {fit.title ? `${fit.title}. ` : ''}
                        {counts.partial} partial, {counts.none} with none.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={edit} className={buttonClass('outline')}>
                        <Pencil size={15} aria-hidden="true" /> Change the text
                    </button>
                    <button type="button" onClick={copy} className={buttonClass('outline')}>
                        <Copy size={15} aria-hidden="true" /> <span aria-live="polite">{copied ? 'Copied' : 'Copy summary'}</span>
                    </button>
                </div>
            </div>

            <div className="mb-8 flex h-2 overflow-hidden rounded-full bg-surface" aria-hidden="true">
                <span className="bg-ok" style={{ width: `${(counts.evidence / counts.total) * 100}%` }} />
                <span className="border-l-2 border-bg bg-warn" style={{ width: `${(counts.partial / counts.total) * 100}%` }} />
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.35fr]">
                <section aria-label="Your job description" className="hidden rounded-lg border border-border bg-surface p-5 lg:sticky lg:top-24 lg:block lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
                    <Annotated text={text} results={fit.results} active={active} onActive={activate} />
                </section>
                <section aria-label="Results, one per requirement" className="overflow-hidden rounded-lg border border-border bg-card">
                    <ol>
                        {fit.results.map((r) => (
                            <Result key={r.id} r={r} active={active === r.id} onActive={activate} />
                        ))}
                    </ol>
                    {fit.unread.length > 0 && (
                        <details className="border-t border-border px-4 py-3 text-sm text-muted">
                            <summary className="cursor-pointer">
                                {fit.unread.length} {fit.unread.length === 1 ? 'line' : 'lines'} I could not check
                            </summary>
                            <ul className="mt-2 space-y-1">
                                {fit.unread.map((u) => (
                                    <li key={u}>{u}</li>
                                ))}
                            </ul>
                        </details>
                    )}
                </section>
            </div>

            <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-2 md:gap-12">
                <section>
                    <h2 className="mb-4 font-display text-xl font-semibold tracking-tight">Read these first</h2>
                    <ul className="border-t border-border">
                        {fit.strongest.map((e) => (
                            <li key={e.id} className="border-b border-border">
                                <Link to={e.source.path} className="group flex items-center justify-between gap-4 py-3.5">
                                    <span>
                                        {e.metric && <span className="block font-display text-lg font-semibold tracking-tight">{e.metric}</span>}
                                        <span className="block text-sm leading-snug text-muted">{e.claim}</span>
                                    </span>
                                    <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-link transition-transform group-hover:translate-x-0.5" />
                                </Link>
                            </li>
                        ))}
                        {!fit.strongest.length && <li className="py-3.5 text-sm text-muted">Nothing here backs this role. That is a real answer too.</li>}
                    </ul>
                </section>
                <section>
                    <h2 className="mb-4 font-display text-xl font-semibold tracking-tight">Worth asking me</h2>
                    <ol className="space-y-4">
                        {fit.questions.map((q, i) => (
                            <li key={q} className="flex gap-4">
                                <span className="font-mono text-sm text-accent tnum">{i + 1}</span>
                                <p className="leading-relaxed">{q}</p>
                            </li>
                        ))}
                    </ol>
                    <a href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(fit.title || 'A role on our team')}`} className={`${buttonClass('solid')} mt-6`}>
                        <Mail size={16} aria-hidden="true" /> Ask me by email
                    </a>
                </section>
            </div>
        </div>
    );
}
