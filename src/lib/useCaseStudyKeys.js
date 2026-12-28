import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { shortcutStore } from './stores';

/**
 * Keys on a case study: 1 to 6 jump to a section, the arrows move between
 * projects, Escape goes back to the keyboard. Nothing happens while the visitor
 * is using something on the page that needs those keys itself.
 */
export default function useCaseStudyKeys({ sections, prev, next }) {
    const navigate = useNavigate();
    useEffect(() => {
        const onKey = (e) => {
            if (e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || shortcutStore.get() !== 'on') return;
            if (document.querySelector('dialog[open]') || document.fullscreenElement) return;
            if (e.target.closest?.('input, textarea, select, [contenteditable], [role="tab"], [role="application"], [role="region"], [role="log"], #try-it, #mobile-menu, video')) return;
            if (document.getElementById('mobile-menu')) return;
            if (e.key === 'Escape') navigate('/');
            else if (e.key === 'ArrowLeft' && prev) navigate(`/work/${prev.slug}`);
            else if (e.key === 'ArrowRight' && next) navigate(`/work/${next.slug}`);
            else if (/^[1-9]$/.test(e.key) && sections[e.key - 1]) navigate(`#${sections[e.key - 1].id}`);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [navigate, sections, prev, next]);
}
