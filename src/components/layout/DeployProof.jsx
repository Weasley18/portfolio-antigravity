import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const ago = (iso) => {
    const mins = Math.round((Date.now() - new Date(iso)) / 60000);
    if (!Number.isFinite(mins) || mins < 0) return '';
    if (mins < 60) return `${Math.max(1, mins)} min ago`;
    if (mins < 60 * 48) return `${Math.round(mins / 60)} h ago`;
    return `${Math.round(mins / 1440)} days ago`;
};

// Only trust a file with the shape CI writes, and a verdict of "pass"
const valid = (d) => d && d.verdict === 'pass' && /^[0-9a-f]{40}$/.test(d.commit) && Array.isArray(d.scanners) && d.scanners.length > 0 && /^https:\/\/github\.com\//.test(d.runUrl);

/**
 * One line in the footer: which commit is live, and what SecPipe said about
 * it. CI writes /deploy.json after the gate passes. If the file isn't there,
 * nothing shows, because a made-up pass would defeat the point.
 */
const DeployProof = () => {
    const [deploy, setDeploy] = useState(null);

    useEffect(() => {
        // The prerender step adds this link only when the file was published
        if (!document.querySelector('link[rel="deploy-proof"]')) return undefined;
        const ctrl = new AbortController();
        fetch('/deploy.json', { signal: ctrl.signal, cache: 'no-cache' })
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => valid(d) && setDeploy(d))
            .catch(() => {});
        return () => ctrl.abort();
    }, []);

    if (!deploy) return null;
    const findings = deploy.scanners.reduce((n, s) => n + (s.findings ?? 0), 0);

    return (
        <details className="group border-t border-border">
            <summary className="mx-auto flex max-w-6xl cursor-pointer list-none items-center gap-2 px-4 py-3 font-mono text-xs text-muted hover:text-ink sm:px-6 md:px-10 [&::-webkit-details-marker]:hidden">
                <ShieldCheck size={14} aria-hidden="true" className="shrink-0 text-ok" />
                <span>
                    gate passed · {deploy.scanners.length} scanners · {deploy.commit.slice(0, 7)} · {ago(deploy.builtAt)}
                </span>
            </summary>
            <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-6 pt-2 text-sm sm:px-6 md:grid-cols-[1fr_1.2fr] md:px-10">
                <p className="max-w-prose leading-relaxed text-muted">
                    This site is checked by SecPipe, my own security gate, before every deploy. If the gate blocks, the old version stays up. {findings === 0 ? 'Nothing was found in this build.' : `${findings} findings were below the blocking level.`}{' '}
                    <a href={deploy.runUrl} target="_blank" rel="noreferrer" className="text-link underline underline-offset-4">
                        See the actual run
                    </a>
                </p>
                <dl className="grid grid-cols-2 gap-x-8 gap-y-1.5 font-mono text-xs">
                    {deploy.scanners.map((s) => (
                        <div key={s.name} className="flex justify-between gap-3 border-b border-border pb-1.5">
                            <dt>{s.name}</dt>
                            <dd className="text-muted">{s.findings ?? 0} found</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </details>
    );
};

export default DeployProof;
