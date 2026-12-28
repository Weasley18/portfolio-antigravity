import { useEffect, useRef, useState } from 'react';
import { Mic, Pause, RotateCcw, Scissors, Undo2 } from 'lucide-react';
import { Eyebrow, LogLine } from '../SimFrame';
import { KEEP, LENGTH, cut, done, formatTime, initial, interim, restore, tick, waiting } from './line';

const PLACES = [
    { id: 'browser', from: 'Browser', button: 'Drop my network' },
    { id: 'server', from: 'Server', button: 'Restart the server' },
    { id: 'sarvam', from: 'Speech API', button: 'Silence the speech API' },
];
const TICK_MS = 220; // one simulated second

export default function LinePanel() {
    const [state, setState] = useState(initial);
    const [running, setRunning] = useState(false);
    const list = useRef(null);
    const finished = done(state);

    useEffect(() => {
        if (!running || finished) return undefined;
        const t = setInterval(() => setState(tick), TICK_MS);
        return () => clearInterval(t);
    }, [running, finished]);

    // Keep the newest sentence in view, inside its own box only
    useEffect(() => {
        if (list.current) list.current.scrollTop = list.current.scrollHeight;
    }, [state.items, state.position]);

    const held = waiting(state);
    const now = interim(state);
    const breakIt = (id) => {
        setRunning(true);
        setState((s) => cut(s, id));
    };
    const reset = () => {
        setRunning(false);
        setState(initial);
    };

    return (
        <div className="grid gap-6 p-5 @2xl:p-6 @4xl:grid-cols-[1.25fr_1fr]">
            <div className="min-w-0">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                    <button type="button" onClick={() => (finished ? (setState(initial), setRunning(true)) : setRunning((r) => !r))} className="btn btn-primary">
                        {running && !finished ? <Pause size={16} aria-hidden="true" /> : <Mic size={16} aria-hidden="true" />}
                        {finished ? 'Talk again' : running ? 'Pause' : state.spoken ? 'Keep talking' : 'Start talking'}
                    </button>
                    <span className="font-mono text-sm text-text-secondary tnum">
                        {formatTime(state.spoken)} of {formatTime(LENGTH)}, played at about 5×
                    </span>
                    {state.spoken > 0 && (
                        <button type="button" onClick={reset} className="ml-auto inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary">
                            <RotateCcw size={14} aria-hidden="true" /> Start over
                        </button>
                    )}
                </div>
                <div ref={list} role="log" aria-label="Transcript" tabIndex={0} className="h-72 overflow-y-auto rounded-lg border border-border bg-bg-elevated p-5 text-lg leading-relaxed">
                    {!state.spoken && <p className="text-base text-text-secondary">The transcript appears here. Dark text is saved. Grey text is still a guess.</p>}
                    {state.items.map((item) =>
                        item.gap ? (
                            <p key={item.id} className="my-2 rounded-md bg-accent-tint px-3 py-2 font-mono text-sm text-accent">
                                No audio from {formatTime(item.gap[0])} to {formatTime(item.gap[1])}
                            </p>
                        ) : (
                            <p key={item.id} lang="hi">
                                {item.partial && '… '}
                                {item.text}
                            </p>
                        ),
                    )}
                    {now && (
                        <p lang="hi" className="text-text-secondary">
                            {now} …
                        </p>
                    )}
                </div>
            </div>
            <div className="flex min-w-0 flex-col gap-5">
                <div>
                    <Eyebrow>Cut the line</Eyebrow>
                    {state.down ? (
                        <button type="button" onClick={() => setState(restore)} className="btn btn-primary w-full justify-center">
                            <Undo2 size={16} aria-hidden="true" /> Bring it back, after {state.downFor} s
                        </button>
                    ) : (
                        <div className="grid gap-2">
                            {PLACES.map((p) => (
                                <button key={p.id} type="button" disabled={finished} onClick={() => breakIt(p.id)} className="flex min-h-[44px] items-center gap-3 rounded-md border border-border bg-bg-elevated px-4 text-left text-sm font-medium transition-colors hover:border-accent disabled:opacity-50">
                                    <Scissors size={15} aria-hidden="true" className="shrink-0 text-accent" /> {p.button}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                <div>
                    <Eyebrow>Audio waiting in the browser</Eyebrow>
                    <div className="h-3 overflow-hidden rounded-full bg-bg-elevated" role="meter" aria-label="Audio waiting in the browser, in seconds" aria-valuemin={0} aria-valuemax={KEEP} aria-valuenow={Math.round(Math.min(held, KEEP))}>
                        <div className={`h-full rounded-full ${held >= KEEP ? 'bg-accent' : 'bg-link'}`} style={{ width: `${Math.min(100, (held / KEEP) * 100)}%` }} />
                    </div>
                    <p className="mt-2 text-sm text-text-secondary">
                        <span className="tnum">{Math.round(Math.min(held, KEEP))} s</span> not saved yet. It can hold {KEEP} s, counted from the last saved sentence.
                    </p>
                </div>
                <ol className="min-h-[9rem] space-y-1.5 rounded-lg bg-[#0e1317] p-4" aria-live="polite" aria-label="What Vaani is doing">
                    {state.log.length === 0 && <LogLine>Listening. Nothing has gone wrong yet.</LogLine>}
                    {state.log.map((l, i) => (
                        <LogLine key={`${l.at}-${i}`} t={l.at} tone={l.tone}>
                            {l.text}
                        </LogLine>
                    ))}
                    {finished && <LogLine tone="good">Everything is saved.</LogLine>}
                </ol>
            </div>
        </div>
    );
}
