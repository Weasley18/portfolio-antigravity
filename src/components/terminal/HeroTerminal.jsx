import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { EASE_OUT } from '../../lib/motion';
import useRunAction from '../../lib/useRunAction';
import { results } from '../../data/results';

const STATUS = {
    pass: 'text-[#3fbf86]',
    gap: 'text-[#e3b341]',
    block: 'text-[#df7c8e]',
};
const TONE = {
    plain: 'text-[#c6d2de]',
    comment: 'text-[#9aa7b4]',
    prompt: 'text-[#8ab8e6]',
    pass: 'text-[#3fbf86]',
    warn: 'text-[#e3b341]',
    link: 'text-[#8ab8e6]',
};
const CHIPS = ['help', 'why 21/24', 'fit', 'trial'];
const gaps = results.filter((r) => r.status === 'gap').length;

// The command code loads on first focus, so it costs the first page load nothing
let engine = null;
const loadEngine = () => (engine ??= import('../../lib/commands'));

const Output = ({ l }) => {
    const cls = `block whitespace-pre-wrap break-words ${TONE[l.tone] ?? TONE.plain}`;
    if (!l.to) return <span className={cls}>{l.text || ' '}</span>;
    const link = `${cls} underline decoration-[#8ab8e6]/40 underline-offset-4 hover:decoration-[#8ab8e6]`;
    return l.to.startsWith('mailto:') ? (
        <a href={l.to} className={link}>
            {l.text}
        </a>
    ) : (
        <Link to={l.to} className={link}>
            {l.text}
        </Link>
    );
};

/**
 * The home hero's one visual: a results log of real project numbers, styled
 * like CI output, with a prompt that works. Always dark, in both themes. Once
 * a command runs, the panel keeps its height and scrolls inside.
 */
const HeroTerminal = () => {
    const reduced = usePrefersReducedMotion();
    const runAction = useRunAction();
    const [entries, setEntries] = useState([]);
    const [value, setValue] = useState('');
    const [ghost, setGhost] = useState('');
    const [cleared, setCleared] = useState(false);
    const [height, setHeight] = useState(null);
    const past = useRef([]);
    const cursor = useRef(0);
    const input = useRef(null);
    const body = useRef(null);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
            if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
            e.preventDefault();
            input.current?.focus();
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, []);

    useEffect(() => {
        if (entries.length) body.current?.scrollTo({ top: body.current.scrollHeight });
    }, [entries]);

    const execute = async (raw) => {
        const text = raw.trim();
        if (!text) return;
        if (height === null) setHeight(body.current.offsetHeight);
        past.current.push(text);
        cursor.current = past.current.length;
        setValue('');
        setGhost('');
        const { runCommand } = await loadEngine();
        const { lines, action } = runCommand(text);
        if (action?.clear) {
            setEntries([]);
            setCleared(true);
            return;
        }
        const note = action?.copy ? await runAction(action) : null;
        setEntries((es) => [...es, { id: past.current.length, text, lines: note ? [...lines, { text: note, tone: 'comment' }] : lines }]);
        if (action && !action.copy) setTimeout(() => runAction(action), action.go ? 350 : 0);
    };

    const change = async (next) => {
        setValue(next);
        const { completion } = await loadEngine();
        setGhost(input.current?.value === next ? completion(next) : '');
    };

    const onKeyDown = (e) => {
        if (e.key === 'Tab' && !e.shiftKey && ghost) {
            e.preventDefault();
            change(value + ghost);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            if (!past.current.length) return;
            e.preventDefault();
            cursor.current = Math.max(0, Math.min(past.current.length, cursor.current + (e.key === 'ArrowUp' ? -1 : 1)));
            change(past.current[cursor.current] ?? '');
        } else if (e.key === 'Escape') {
            input.current.blur();
        }
    };

    return (
        <div className="overflow-hidden rounded-lg border border-[#252a2f] bg-[#0a0e11] text-[#e9f3fe] shadow-paper">
            <div className="flex items-center justify-between border-b border-[#252a2f] px-4 py-3 font-mono text-xs text-[#9aa7b4]">
                <span>results.log</span>
                <span className="tnum">
                    {results.length} results · {gaps} with known gaps
                </span>
            </div>

            <div
                ref={body}
                role="log"
                aria-label="Terminal output"
                tabIndex={height === null ? undefined : 0}
                className="overflow-y-auto py-2 font-mono text-[13px] leading-relaxed [scrollbar-width:thin]"
                style={height === null ? undefined : { height }}
            >
                {!cleared && (
                    <ol>
                        {results.map((row, i) => (
                            <motion.li
                                key={`${row.project}-${row.check}`}
                                initial={reduced ? false : { opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={reduced ? undefined : { duration: 0.25, ease: EASE_OUT, delay: 0.3 + i * 0.08 }}
                            >
                                <Link
                                    to={row.to}
                                    className="grid grid-cols-[4.75rem_1fr_auto] items-baseline gap-x-3 px-4 py-1.5 transition-colors hover:bg-white/[0.04] sm:grid-cols-[4.75rem_8.25rem_1fr_auto]"
                                >
                                    <span className="text-[#8ab8e6]">{row.project}</span>
                                    <span className="hidden text-[#9aa7b4] sm:block">{row.check}</span>
                                    <span className="min-w-0 break-words tnum">
                                        <span className="text-[#9aa7b4] sm:hidden">{row.check}: </span>
                                        {row.result}
                                    </span>
                                    <span className={`text-right ${STATUS[row.status]}`}>{row.label}</span>
                                </Link>
                            </motion.li>
                        ))}
                    </ol>
                )}
                {entries.map((e) => (
                    <div key={e.id} className="px-4 pt-3">
                        <p className="break-words">
                            <span className="text-[#df7c8e]">$</span> {e.text}
                        </p>
                        {e.lines.map((l, i) => (
                            <Output key={i} l={l} />
                        ))}
                    </div>
                ))}
            </div>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    execute(value);
                }}
                className="flex items-center gap-2 border-t border-[#252a2f] px-4 font-mono text-[13px] focus-within:bg-white/[0.03]"
                onClick={() => input.current?.focus()}
            >
                <label htmlFor="terminal-input" className="text-[#df7c8e]">
                    <span aria-hidden="true">$</span>
                    <span className="sr-only">Terminal. Type help for commands.</span>
                </label>
                <span className="relative flex-1">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center whitespace-pre text-[#9aa7b4]">
                        <span className="invisible">{value}</span>
                        <span className="opacity-60">{ghost}</span>
                    </span>
                    {/* 16px on phones, or iOS zooms the page on focus */}
                    <input
                        id="terminal-input"
                        ref={input}
                        value={value}
                        onChange={(e) => change(e.target.value)}
                        onFocus={loadEngine}
                        onKeyDown={onKeyDown}
                        placeholder="type help"
                        autoComplete="off"
                        autoCapitalize="off"
                        autoCorrect="off"
                        spellCheck="false"
                        maxLength={120}
                        className="relative h-11 w-full bg-transparent text-base text-[#e9f3fe] caret-[#e9f3fe] outline-none placeholder:text-[#9aa7b4] sm:text-[13px]"
                    />
                </span>
                <kbd className="hidden rounded border border-[#252a2f] px-1.5 py-0.5 text-[11px] text-[#9aa7b4] sm:block [@media(pointer:coarse)]:hidden">/</kbd>
            </form>
            <ul className="hidden flex-wrap gap-2 border-t border-[#252a2f] px-4 py-3 [@media(pointer:coarse)]:flex">
                {CHIPS.map((c) => (
                    <li key={c}>
                        <button type="button" onClick={() => execute(c)} className="min-h-[40px] rounded-md border border-[#252a2f] px-3 font-mono text-[13px] text-[#c6d2de] active:bg-white/[0.06]">
                            {c}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default HeroTerminal;
