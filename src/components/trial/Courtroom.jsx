import { useEffect, useReducer, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Mail, RotateCcw } from 'lucide-react';
import { charge, counsel, exhibits, MAX_QUESTIONS, questions, verdicts } from '../../data/trial';
import { evidenceById } from '../../data/evidence';
import { personalInfo } from '../../data/personalInfo';
import { initial, reduce, SCRIPT_LENGTH, seenExhibits, transcript } from '../../lib/trial';
import { buttonClass } from '../../lib/buttonClass';
import { EASE_OUT } from '../../lib/motion';
import { scales } from '../../lib/swarm/shapes';
import Swarm from '../ui/Swarm';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const SIDE = {
    prosecution: { edge: 'border-accent', text: 'text-accent' },
    defence: { edge: 'border-link', text: 'text-link' },
};

// Which way the scales lean: towards whoever spoke last, then towards the vote
const TILT = { level: scales(0), prosecution: scales(-0.8), defence: scales(0.8), ready: scales(1.2), notReady: scales(-1.2), hung: scales(0.05) };

const Bench = ({ side, speaking }) => {
    const c = counsel[side];
    return (
        <div className={`flex-1 border-t-2 px-4 py-3 transition-colors md:px-5 ${speaking ? SIDE[side].edge : 'border-transparent'}`}>
            <p className={`text-[15px] ${SIDE[side].text}`}>{c.side}</p>
            <p className="font-extrabold leading-tight">{c.name}</p>
            <p className="mt-0.5 hidden text-sm text-muted sm:block">{c.persona}</p>
        </div>
    );
};

const Line = ({ line, fresh, reduced }) => {
    if (line.by === 'you') {
        return (
            <li className="flex justify-center py-1">
                <p className="rounded-md bg-surface px-4 py-2 text-sm">
                    <span className="sr-only">You asked: </span>
                    {line.text}
                </p>
            </li>
        );
    }
    const right = line.by === 'defence';
    return (
        <motion.li
            initial={fresh && !reduced ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className={`flex ${right ? 'justify-end' : ''}`}
        >
            <blockquote className={`max-w-[34rem] ${right ? 'border-r-2 pr-4 text-right md:pr-5' : 'border-l-2 pl-4 md:pl-5'} ${SIDE[line.by].edge}`}>
                <span className="sr-only">{counsel[line.by].side}: </span>
                <p className="text-lg leading-relaxed">{line.text}</p>
                {line.exhibit && <p className={`mt-1 text-[15px] ${SIDE[line.by].text}`}>Exhibit {line.exhibit} entered</p>}
            </blockquote>
        </motion.li>
    );
};

const ExhibitRail = ({ seen }) => (
    <aside aria-label="Exhibits" className="border-t border-border bg-surface p-5 lg:border-l lg:border-t-0">
        <p className="mb-3 text-[15px] text-muted">
            Exhibits, {seen.length} of {Object.keys(exhibits).length}
        </p>
        <ul className="space-y-2">
            {Object.entries(exhibits).map(([key, x]) => {
                const open = seen.includes(key);
                const e = evidenceById[x.evidence];
                return (
                    <li key={key} className={`rounded-md border px-3 py-2.5 ${open ? 'border-border bg-card' : 'hidden border-dashed border-border lg:block'}`}>
                        {open ? (
                            <Link to={e.source.path} className="group block">
                                <span className="block text-sm font-medium leading-snug transition-colors group-hover:text-link">
                                    <span className="text-[15px] text-muted">{key}</span> {x.title}
                                </span>
                                <span className="block text-sm leading-snug text-muted">{e.claim}</span>
                            </Link>
                        ) : (
                            <span className="text-sm text-muted">
                                <span className="text-[15px]">{key}</span> Not entered yet
                            </span>
                        )}
                    </li>
                );
            })}
        </ul>
    </aside>
);

export default function Courtroom() {
    const reduced = usePrefersReducedMotion();
    const [state, dispatch] = useReducer(reduce, initial);
    const lines = transcript(state);
    const seen = seenExhibits(state);
    const last = lines[lines.length - 1];
    const log = useRef(null);
    const verdictRef = useRef(null);
    const { phase } = state;
    const verdict = state.verdict && verdicts[state.verdict];
    const left = MAX_QUESTIONS - state.asked.length;

    // Keep the newest line in view inside the panel, without moving the page
    useEffect(() => {
        const el = log.current;
        if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
    }, [lines.length, reduced]);
    useEffect(() => {
        if (phase === 'verdict') verdictRef.current?.focus();
    }, [phase]);

    const send = (type, extra) => () => dispatch({ type, ...extra });

    return (
        <div className="overflow-hidden rounded-2xl bg-card">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-case px-5 py-3.5 text-case-ink">
                <p className="title-item">{charge}</p>
                <p className="text-[15px] text-case-muted">Scripted counsel · real evidence</p>
            </div>

            <div className="flex border-b border-border bg-card">
                <Bench side="prosecution" speaking={last?.by === 'prosecution'} />
                <Swarm shape={TILT[verdict ? state.verdict : last?.by] ?? TILT.level} auto={phase !== 'charge'} want={phase !== 'charge'} grain={34} className="my-3 h-14 w-24 shrink-0 self-center md:h-20 md:w-36" />
                <Bench side="defence" speaking={last?.by === 'defence'} />
            </div>

            <div className="grid lg:grid-cols-[1fr_17rem]">
                <div className="flex min-w-0 flex-col">
                    <div ref={log} role="log" aria-label="Transcript" tabIndex={0} className="h-[21rem] overflow-y-auto px-5 py-6 md:px-7 [scrollbar-width:thin]">
                        {phase === 'charge' ? (
                            <div className="flex h-full max-w-lg flex-col justify-center">
                                <p className="mb-2 title-item !text-[1.35rem]">You are the jury.</p>
                                <p className="leading-relaxed text-muted">
                                    Six short speeches, up to three questions from you, then a vote. It takes about 90 seconds, and nothing moves until you say so.
                                </p>
                            </div>
                        ) : (
                            <ol className="space-y-6">
                                {lines.map((l, i) => (
                                    <Line key={i} line={l} fresh={i === lines.length - 1} reduced={reduced} />
                                ))}
                            </ol>
                        )}
                    </div>

                    <div className="border-t border-border p-5 md:px-7">
                        {phase === 'charge' && (
                            <button type="button" onClick={send('next')} className={buttonClass('solid')}>
                                Open the court <ArrowRight size={16} aria-hidden="true" />
                            </button>
                        )}

                        {phase === 'debate' && (
                            <div className="flex flex-wrap items-center gap-3">
                                <button type="button" onClick={send('next')} className={buttonClass('solid')}>
                                    {state.spoken < SCRIPT_LENGTH ? 'Next' : 'Question them'} <ArrowRight size={16} aria-hidden="true" />
                                </button>
                                <button type="button" onClick={send('back')} className={buttonClass('outline')}>
                                    <ArrowLeft size={16} aria-hidden="true" /> Back
                                </button>
                                {state.spoken < SCRIPT_LENGTH && (
                                    <button type="button" onClick={send('skip')} className={buttonClass('text')}>
                                        Skip to the questions
                                    </button>
                                )}
                                <span className="ml-auto text-[15px] text-muted tnum">
                                    {state.spoken} of {SCRIPT_LENGTH}
                                </span>
                            </div>
                        )}

                        {phase === 'questions' && (
                            <div>
                                <p className="mb-3 text-sm text-muted">
                                    {left ? `Ask up to ${left} ${left === 1 ? 'more question' : state.asked.length ? 'more questions' : 'questions'}.` : 'That was your last question.'} Some answers bring in new exhibits.
                                </p>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    {['prosecution', 'defence'].map((side) => (
                                        <div key={side}>
                                            <p className={`mb-2 text-[15px] ${SIDE[side].text}`}>Ask the {counsel[side].side.toLowerCase()}</p>
                                            <ul className="space-y-2.5">
                                                {questions
                                                    .filter((q) => q.to === side)
                                                    .map((q) => (
                                                        <li key={q.id}>
                                                            <button
                                                                type="button"
                                                                disabled={!left || state.asked.includes(q.id)}
                                                                onClick={send('ask', { id: q.id })}
                                                                className="press min-h-[44px] w-full px-3.5 py-2 text-left font-bold leading-snug"
                                                            >
                                                                {q.q}
                                                            </button>
                                                        </li>
                                                    ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-5 flex flex-wrap gap-3">
                                    <button type="button" onClick={send('next')} className={buttonClass('solid')}>
                                        I am ready to vote <ArrowRight size={16} aria-hidden="true" />
                                    </button>
                                    <button type="button" onClick={send('back')} className={buttonClass('outline')}>
                                        <ArrowLeft size={16} aria-hidden="true" /> Back
                                    </button>
                                </div>
                            </div>
                        )}

                        {phase === 'vote' && (
                            <div>
                                <p className="mb-3 title-item">Is he ready to ship on your backend team?</p>
                                <div className="flex flex-wrap gap-3">
                                    {Object.entries(verdicts).map(([id, v]) => (
                                        <button key={id} type="button" onClick={send('vote', { verdict: id })} className={buttonClass('outline')}>
                                            {v.label}
                                        </button>
                                    ))}
                                    <button type="button" onClick={send('back')} className={buttonClass('text')}>
                                        Ask more first
                                    </button>
                                </div>
                                <p className="mt-3 text-sm text-muted">Your vote stays in this tab. Nobody counts it, me included.</p>
                            </div>
                        )}

                        {phase === 'verdict' && (
                            <div>
                                <h2 ref={verdictRef} tabIndex={-1} className="mb-2 title-item !text-[1.35rem] outline-none">
                                    {verdict.title}
                                </h2>
                                <p className="mb-5 max-w-prose leading-relaxed text-muted">{verdict.body}</p>
                                <div className="flex flex-wrap gap-3">
                                    {verdict.cta === 'fit' ? (
                                        <Link to="/fit" className={buttonClass('solid')}>
                                            Check me against your role <ArrowRight size={16} aria-hidden="true" />
                                        </Link>
                                    ) : (
                                        <a href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(`Verdict: ${verdict.label.toLowerCase()}`)}`} className={buttonClass('solid')}>
                                            <Mail size={16} aria-hidden="true" /> Email me
                                        </a>
                                    )}
                                    <Link to="/work/the-docket#try-it" className={buttonClass('outline')}>
                                        Play the real courtroom game
                                    </Link>
                                    <button type="button" onClick={send('reset')} className={buttonClass('text')}>
                                        <RotateCcw size={15} aria-hidden="true" /> Retry the case
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <ExhibitRail seen={seen} />
            </div>
        </div>
    );
}
