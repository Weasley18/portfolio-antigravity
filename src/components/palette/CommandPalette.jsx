import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { searchPalette } from '../../lib/commands';
import useRunAction from '../../lib/useRunAction';

/**
 * Cmd/Ctrl+K. A native <dialog>, so the browser handles the focus trap,
 * Escape, and handing focus back.
 */
const CommandPalette = ({ onClose }) => {
    const runAction = useRunAction();
    const dialog = useRef(null);
    const list = useRef(null);
    const [query, setQuery] = useState('');
    const [index, setIndex] = useState(0);
    const [note, setNote] = useState('');
    const items = useMemo(() => searchPalette(query), [query]);
    const active = items[Math.min(index, items.length - 1)];

    useEffect(() => {
        const el = dialog.current;
        el.showModal();
        return () => el.close();
    }, []);

    useEffect(() => {
        list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
    }, [active]);

    const choose = async (item) => {
        if (!item) return;
        const message = await runAction(item.action);
        if (message) {
            setNote(message);
            setTimeout(onClose, 900);
        } else onClose();
    };

    const onKeyDown = (e) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (step && items.length) {
            e.preventDefault();
            setIndex((i) => (Math.min(i, items.length - 1) + step + items.length) % items.length);
        }
        if (e.key === 'Enter') {
            e.preventDefault();
            choose(active);
        }
    };

    return (
        <dialog
            ref={dialog}
            // The browser reports a close a moment late. Closing both here means a
            // quick Ctrl+K after Escape can't arrive while the state says open
            onCancel={(e) => {
                e.preventDefault();
                e.currentTarget.close(); // hands focus back
                onClose();
            }}
            onClose={onClose}
            onClick={(e) => e.target === dialog.current && dialog.current.close()}
            aria-label="Search this site"
            className="m-0 mx-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] rounded-lg border border-border bg-card p-0 text-ink backdrop:bg-[#0a0e11]/60"
        >
            <div className="flex items-center gap-3 border-b border-border px-4">
                <Search size={17} aria-hidden="true" className="shrink-0 text-muted" />
                <input
                    role="combobox"
                    aria-expanded="true"
                    aria-controls="palette-list"
                    aria-activedescendant={active ? `pal-${active.id}` : undefined}
                    aria-label="Search pages, projects, skills and actions"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setIndex(0);
                    }}
                    onKeyDown={onKeyDown}
                    placeholder="Search pages, projects and skills"
                    autoComplete="off"
                    spellCheck="false"
                    className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted"
                />
                <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted">Esc</kbd>
            </div>
            <ul id="palette-list" ref={list} role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
                {items.map((item, i) => (
                    <li key={item.id} role="presentation">
                        {!query && item.group !== items[i - 1]?.group && (
                            <p aria-hidden="true" className="px-3 pb-1 pt-3 font-mono text-xs text-muted">
                                {item.group}
                            </p>
                        )}
                        <div
                            id={`pal-${item.id}`}
                            role="option"
                            aria-selected={item === active}
                            onClick={() => choose(item)}
                            onPointerMove={() => item !== active && setIndex(i)}
                            className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-4 rounded-md px-3 py-2 ${item === active ? 'bg-tint' : ''}`}
                        >
                            <span className="shrink-0 text-[15px]">{item.label}</span>
                            <span className="truncate text-sm text-muted">{query ? `${item.group}${item.hint ? ` · ${item.hint}` : ''}` : item.hint}</span>
                        </div>
                    </li>
                ))}
            </ul>
            {!items.length && <p className="px-5 pb-5 text-sm text-muted">Nothing matches “{query}”. Try a project, a page or a skill.</p>}
            <p role="status" className={note ? 'border-t border-border px-5 py-3 text-sm text-ok' : 'sr-only'}>
                {note ? `Email ${note}.` : `${items.length} results`}
            </p>
        </dialog>
    );
};

export default CommandPalette;
