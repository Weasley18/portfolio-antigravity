import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { EASE_OUT } from '../../lib/motion';
import useRunAction from '../../lib/useRunAction';
import { wordStore } from '../../lib/stores';
import { results } from '../../data/results';

const STATUS = {
    pass: 'text-[#5fdca6]',
    gap: 'text-[#ffd257]',
    block: 'text-[#ff7db8]',
};
const TONE = {
    plain: 'text-case-ink',
    comment: 'text-case-muted',
    prompt: 'text-[#b9b8ff]',
    pass: 'text-[#5fdca6]',
    warn: 'text-[#ffd257]',
    link: 'text-[#b9b8ff]',
};
const CHIPS = ['help', 'why 21/24', 'spell hello', 'fit', 'trial'];
const gaps = results.filter((r) => r.status === 'gap').length;

// The command code loads on first focus, so it costs the first page load nothing
let engine = null;
const loadEngine = () => (engine ??= import('../../lib/commands'));

const Output = ({ l }) => {
    const cls = `block whitespace-pre-wrap break-words ${TONE[l.tone] ?? TONE.plain}`;
    if (!l.to) return <span className={cls}>{l.text || ' '}</span>;
    const link = `${cls} underline decoration-[#b9b8ff]/40 underline-offset-4 hover:decoration-[#b9b8ff]`;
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
 * A results log of real project numbers, styled like CI output, with a prompt
 * that works. Always dark, in both themes. It fills whatever height it is given
 * and scrolls inside, so running a command never moves the page.
 */
const Terminal = () => {
    const reduced = usePrefersReducedMotion();
    const runAction = useRunAction();
    const [entries, setEntries] = useState([]);
    const [value, setValue] = useState('');
    const [ghost, setGhost] = useState('');
    const [cleared, setCleared] = useState(false);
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
        past.current.push(text);
        cursor.current = past.current.length;
        setValue('');
        setGhost('');
        const { runCommand } = await loadEngine();
        const { lines, action, say } = runCommand(text);
        wordStore.set(say ?? null);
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
        <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-case text-case-ink">
            <div className="flex items-center justify-between border-b border-case-line px-4 py-3 font-mono text-[13px] text-case-muted">
                <span>results.log</span>
                <span className="flex items-center gap-3 tnum">
                    <span>
                        {results.length} results · {gaps} with known gaps
                    </span>
                </span>
            </div>

            <div
                ref={body}
                role="log"
                aria-label="Terminal output"
                tabIndex={0}
                className="min-h-0 flex-1 overflow-y-auto py-2 font-mono text-[13px] leading-relaxed [scrollbar-width:thin]"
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
                                    <span className="text-[#b9b8ff]">{row.project}</span>
                                    <span className="hidden text-case-muted sm:block">{row.check}</span>
                                    <span className="min-w-0 break-words tnum">
                                        <span className="text-case-muted sm:hidden">{row.check}: </span>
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
                            <span className="text-[#ff7db8]">$</span> {e.text}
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
                className="flex items-center gap-2 border-t border-case-line px-4 font-mono text-[13px] focus-within:bg-white/[0.03]"
                onClick={() => input.current?.focus()}
            >
                <label htmlFor="terminal-input" className="text-[#ff7db8]">
                    <span aria-hidden="true">$</span>
                    <span className="sr-only">Terminal. Type help for commands.</span>
                </label>
                <span className="relative flex-1">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center whitespace-pre text-case-muted">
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
                        className="relative h-11 w-full bg-transparent text-base text-case-ink caret-white outline-none placeholder:text-case-muted sm:text-[13px]"
                    />
                </span>
                <kbd className="hidden text-[13px] text-case-muted sm:block [@media(pointer:coarse)]:hidden">press / to type</kbd>
            </form>
            <ul className="hidden gap-2 overflow-x-auto border-t border-case-line px-4 py-2 [scrollbar-width:none] [@media(pointer:coarse)]:flex">
                {CHIPS.map((c) => (
                    <li key={c} className="shrink-0">
                        <button type="button" onClick={() => execute(c)} className="min-h-[40px] whitespace-nowrap border border-case-line px-3 font-mono text-[13px] text-case-ink active:bg-white/[0.06]">
                            {c}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Terminal;
