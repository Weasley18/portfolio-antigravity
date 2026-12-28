import { lazy, Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { home, keyStyle, keys, words } from '../../data/keys';
import { clickSound } from '../../lib/keySound';
import { shortcutStore, soundStore, themeStore } from '../../lib/stores';
import PillLink from '../ui/PillLink';

const Terminal = lazy(() => import('../terminal/Terminal'));

// Key name and width, where a letter key is 1
const chars = (s) => [...s].map((c) => [c, 1]);
const ROWS = [
    [['escape', 1], ...chars('1234567890-='), ['backspace', 2]],
    [['tab', 1.5], ...chars('qwertyuiop[]'), ['\\', 1.5]],
    [['capslock', 1.75], ...chars("asdfghjkl;'"), ['enter', 2.25]],
    [['shift', 2.25], ...chars('zxcvbnm,./'), ['shift-right', 2.75]],
    [['control', 1.5], ['alt', 1.5], [' ', 8], ['alt-right', 1.5], ['fn', 1.5]],
];
const LEGEND = { escape: 'esc', backspace: 'delete', capslock: 'caps', 'shift-right': 'shift', control: 'ctrl', 'alt-right': 'alt', ' ': '' };

// Phones get only the keys that do something, big enough to hit
const PHONE = [
    ['h', 'v', 'd', 's', 'u', 'f'],
    ['w', 'e', 'k', 'a', 't', 'c', 'r', 'g', 'x', 'p', 'n', '/'],
];

const legend = (id) => LEGEND[id] ?? (id.length === 1 ? id.toUpperCase() : id);
const keyName = (e) => {
    const k = e.key.toLowerCase();
    return (k === 'shift' || k === 'alt') && e.location === 2 ? `${k}-right` : k;
};
const target = (k) => (k.slug ? `/work/${k.slug}` : k.to);
const isTyping = (el) => /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName) || el?.isContentEditable;

const Key = ({ id, down, on, onPress, size, phone = false }) => {
    const k = keys[id];
    return (
        <button
            type="button"
            // Keys that do nothing are for show, so only the mouse can reach them
            aria-hidden={k ? undefined : true}
            tabIndex={k ? 0 : -1}
            aria-pressed={k && !k.action && id !== 'escape' ? on : undefined}
            onClick={() => onPress(id)}
            className={`cap k ${k?.c ? 'cap-key' : ''} ${id.length > 1 && id !== 'enter' ? 'cap-mod' : ''} ${down ? 'down' : ''} ${phone ? '!h-16 !rounded-xl !p-2.5' : ''}`}
            style={{ ...(size && { flex: `${size} 1 0` }), ...(k?.c && keyStyle(k)) }}
        >
            <span className={`font-extrabold leading-none ${k?.c ? 'glow' : ''} ${phone ? 'text-lg' : 'text-[clamp(0.8rem,1.5vw,1.35rem)]'}`}>
                {legend(id)}
                {id === ' ' && <span className="sr-only">Space</span>}
            </span>
            {/* Narrow keyboards print only the letter, but still say the name */}
            {k && <span className={`truncate font-bold leading-none ${phone ? 'text-sm' : 'sr-only text-[clamp(0.7rem,0.9vw,0.875rem)] tracking-[-0.01em] lg:not-sr-only lg:truncate'}`}>{k.short ?? k.name}</span>}
        </button>
    );
};

const Toggle = ({ store, on, children }) => (
    <button type="button" aria-pressed={on} onClick={() => store.set(on ? 'off' : 'on')} className="min-h-[40px] font-semibold underline decoration-2 underline-offset-4 hover:text-link">
        {children} {on ? 'on' : 'off'}
    </button>
);

/**
 * The home page. A screen, and the keyboard that drives it. One press shows a
 * project or page, a second press opens it. Slash turns the screen into a
 * terminal, and the keys still move while you type in it.
 */
const Keyboard = () => {
    const navigate = useNavigate();
    const [shown, setShown] = useState({ id: 'escape', ...home });
    const [down, setDown] = useState(() => new Set());
    const [typing, setTyping] = useState(false);
    const sound = useSyncExternalStore(soundStore.subscribe, soundStore.get, soundStore.getServer) === 'on';
    const shortcuts = useSyncExternalStore(shortcutStore.subscribe, shortcutStore.get, shortcutStore.getServer) === 'on';
    const root = useRef(null);
    const typed = useRef('');

    const open = useCallback(
        (k) => {
            if (k.href) window.open(k.href, '_blank', 'noopener');
            else if (target(k)) navigate(target(k));
        },
        [navigate],
    );

    const press = useCallback(
        (id) => {
            const k = keys[id];
            typed.current = (typed.current + id).slice(-5);
            const word = Object.keys(words).find((w) => typed.current.endsWith(w));
            if (k?.action === 'type') {
                setTyping(true);
                return;
            }
            setTyping(false);
            if (k?.action === 'lights') {
                const dark = themeStore.get() !== 'dark';
                themeStore.set(dark ? 'dark' : 'light');
                setShown({ id, name: dark ? 'Lights off.' : 'Lights on.', line: dark ? 'Now the letters do the work. Press N to switch them back on.' : 'Press N again if you prefer the dark.' });
            } else if (k?.action === 'sounds') {
                const on = soundStore.get() !== 'on';
                soundStore.set(on ? 'on' : 'off');
                if (on) clickSound();
                setShown({ id, name: on ? 'Clicky.' : 'Quiet.', line: on ? 'Every key has a sound now, and no two sound the same. Press M to stop it.' : 'Your neighbours say thank you.' });
            } else if (word) {
                setShown({ id: word, ...words[word] });
            } else if (id === 'escape') {
                setShown({ id, ...home });
            } else if (k && shown.id === id) {
                open(k);
            } else {
                setShown(k ? { id, ...k } : { id, name: `Nothing on ${legend(id).toUpperCase()}.`, line: 'Not yet, anyway. Give me a few months, or try one of the coloured keys.' });
            }
        },
        [open, shown.id],
    );

    // The visitor's own keyboard
    useEffect(() => {
        const inView = () => {
            const box = root.current.getBoundingClientRect();
            return box.bottom > window.innerHeight * 0.35;
        };
        const onDown = (e) => {
            if (document.querySelector('dialog[open]')) return;
            const id = keyName(e);
            setDown((d) => (d.has(id) ? d : new Set(d).add(id)));
            if (!e.repeat) clickSound();
            const el = e.target;
            if (isTyping(el) || e.repeat || e.metaKey || e.altKey || e.ctrlKey) return;
            // Shift, Caps Lock, the arrows and the like move on screen and do nothing else
            if (id.length > 1 && !['enter', 'escape', 'backspace'].includes(id)) return;
            // A focused button or link keeps its own Enter and Space
            if ((id === 'enter' || id === ' ') && el.closest?.('a, button, summary, [role="tab"]')) return;
            if (id === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0 });
                press('/');
                return;
            }
            // Further down the page, Space scrolls and letters are left alone
            if (shortcutStore.get() !== 'on' || !inView()) return;
            if (id === ' ' || id === "'") e.preventDefault();
            press(id);
        };
        const onUp = (e) => setDown((d) => {
            const next = new Set(d);
            next.delete(keyName(e));
            return next;
        });
        const clear = () => setDown(new Set()); // Alt+Tab never sends its keyup
        document.addEventListener('keydown', onDown);
        document.addEventListener('keyup', onUp);
        window.addEventListener('blur', clear);
        return () => {
            document.removeEventListener('keydown', onDown);
            document.removeEventListener('keyup', onUp);
            window.removeEventListener('blur', clear);
        };
    }, [press]);

    const leaveTerminal = useCallback(() => {
        setTyping(false);
        setShown({ id: 'escape', ...home });
    }, []);

    const goes = target(shown) || shown.href;
    const cta = shown.cta ?? (shown.href ? (shown.id === 'r' ? 'Open the PDF' : `Go to ${shown.name}`) : `Open ${shown.slug ? shown.name : 'it'}`);
    const colour = shown.c ? keyStyle(shown) : undefined;

    return (
        <section ref={root} aria-label="Start here">
            <h1 className="sr-only">Harsh Ringsia, backend and AI engineer in Bengaluru</h1>
            <div className="mb-6 h-[17.5rem] md:h-[clamp(15.5rem,33vh,19.5rem)]">
                {typing ? (
                    <Suspense fallback={<div className="h-full rounded-2xl bg-case" aria-busy="true" aria-label="Loading the terminal" />}>
                        <Terminal onExit={leaveTerminal} />
                    </Suspense>
                ) : (
                    <div aria-live="polite" className="flex h-full flex-col justify-end">
                        <p style={{ fontSize: `min(${(92 / (Math.max(10, shown.name.length) * 0.37)).toFixed(1)}vw, clamp(6rem, min(13vw, 18vh), 11.5rem))` }} className="font-display font-black leading-[0.8] tracking-[-0.015em]">
                            {shown.name}
                        </p>
                        <p className="mt-4 min-h-[4.2em] max-w-[36em] text-lg leading-snug sm:min-h-[2.75em] md:text-xl md:leading-snug">
                            <span className={shown.touchLine && '[@media(hover:none)]:hidden'}>{shown.line}</span>
                            {shown.touchLine && <span className="hidden [@media(hover:none)]:inline">{shown.touchLine}</span>}
                        </p>
                        <div className="mt-3 flex h-[3.25rem] flex-wrap items-center gap-x-4">
                            {shown.id === 'escape' && (
                                <>
                                    <PillLink to="/fit">
                                        Check my fit <span className="-ml-1 hidden sm:inline">for your role</span>
                                    </PillLink>
                                    <PillLink to="/work" variant="outline" icon={false}>
                                        See the work
                                    </PillLink>
                                </>
                            )}
                            {goes && (
                                <>
                                    <button type="button" onClick={() => open(shown)} style={colour} className={`cap ${colour ? 'cap-key' : 'cap-solid'} group inline-flex h-11 items-center gap-2 px-5 font-bold`}>
                                        <span className={colour && 'glow'}>{cta}</span>
                                        <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                                    </button>
                                    {!words[shown.id] && (
                                        <span className="text-base text-muted">
                                            or {shown.id === ' ' ? 'press Space' : `press ${legend(shown.id)}`} again
                                        </span>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <div className="case hidden rounded-[clamp(14px,1.9vw,26px)] bg-case p-[clamp(10px,1.5vw,22px)] pb-[clamp(16px,2vw,30px)] md:block" role="group" aria-label="Keyboard. Each key shows a project or a page.">
                <div className="flex flex-col gap-[clamp(9px,0.95vw,14px)]">
                    {ROWS.map((row, i) => (
                        <div key={i} className="flex gap-[clamp(4px,0.5vw,7px)]">
                            {row.map(([id, size]) => (
                                <Key key={id} id={id} size={size} down={down.has(id)} on={shown.id === id} onPress={press} />
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="case space-y-3.5 rounded-3xl bg-case p-3.5 pb-5 md:hidden" role="group" aria-label="Keys. Each one shows a project or a page.">
                <div className="grid grid-cols-3 gap-x-2 gap-y-3">
                    {PHONE[0].map((id) => (
                        <Key key={id} id={id} phone on={shown.id === id} onPress={press} />
                    ))}
                </div>
                <div className="grid grid-cols-4 gap-x-2 gap-y-3">
                    {PHONE[1].map((id) => (
                        <Key key={id} id={id} phone on={shown.id === id} onPress={press} />
                    ))}
                </div>
                <div className="flex gap-2">
                    <Key id=" " size={2} phone on={shown.id === ' '} onPress={press} />
                    <Key id="enter" size={1} phone on={shown.id === 'enter'} onPress={press} />
                </div>
            </div>

            <div className="js-only mt-5 flex flex-wrap items-center gap-x-7 text-base">
                <Toggle store={soundStore} on={sound}>
                    Key sounds:
                </Toggle>
                <span className="hidden [@media(hover:hover)]:block">
                    <Toggle store={shortcutStore} on={shortcuts}>
                        Letter shortcuts:
                    </Toggle>
                </span>
            </div>
        </section>
    );
};

export default Keyboard;
