import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { createShootout } from '../../simulations/penalty/draw';
import { KICKS, VERDICT } from '../../simulations/penalty/engine';
import { personalInfo } from '../../data/personalInfo';
import { buttonClass } from '../../lib/buttonClass';

const DOT = { goal: 'bg-[#3fbf86] border-transparent', saved: 'bg-[#df7c8e] border-transparent', wide: 'border-[#df7c8e]' };

const readBest = () => {
    try {
        return Number(localStorage.getItem('penalty-best')) || 0;
    } catch {
        return 0;
    }
};

export default function Shootout() {
    const reduced = usePrefersReducedMotion();
    const canvas = useRef(null);
    const game = useRef(null);
    const [kicks, setKicks] = useState([]);
    const [best, setBest] = useState(readBest);
    const goals = kicks.filter((k) => k === 'goal').length;
    const over = kicks.length === KICKS;

    useEffect(() => {
        const g = createShootout(canvas.current, { reduced, onResult: (r) => setKicks((ks) => [...ks, r]) });
        game.current = g;
        canvas.current.focus({ preventScroll: true });
        return () => g.dispose();
    }, [reduced]);

    // Put the ball back on the spot, or stop after the fifth kick
    useEffect(() => {
        if (!kicks.length) return undefined;
        if (kicks.length < KICKS) {
            const t = setTimeout(() => game.current?.nextKick(), 1100);
            return () => clearTimeout(t);
        }
        const t = setTimeout(() => {
            game.current?.setPaused(true);
            const score = kicks.filter((k) => k === 'goal').length;
            setBest((b) => {
                const next = Math.max(b, score);
                try {
                    localStorage.setItem('penalty-best', String(next));
                } catch {
                    // storage blocked: the best still shows for this visit
                }
                return next;
            });
        }, 900);
        return () => clearTimeout(t);
    }, [kicks]);

    const again = () => {
        setKicks([]);
        game.current?.nextKick();
        game.current?.setPaused(false);
        canvas.current.focus({ preventScroll: true });
    };

    const last = kicks[kicks.length - 1];
    return (
        <div className="overflow-hidden rounded-lg border border-[#252a2f] bg-[#0a0e11] text-[#e9f3fe]">
            <div className="flex items-center justify-between gap-4 border-b border-[#252a2f] px-4 py-3">
                <p className="font-mono text-xs text-[#9aa7b4]" role="status">
                    {over ? `${goals} of ${KICKS} scored` : last ? `${VERDICT[last]} ${KICKS - kicks.length} to go` : 'Point, wait for the ring to tighten, then shoot'}
                </p>
                <div className="flex gap-1.5" aria-hidden="true">
                    {Array.from({ length: KICKS }, (_, i) => (
                        <span key={i} className={`h-3 w-3 rounded-full border ${DOT[kicks[i]] ?? 'border-[#3a444d]'}`} />
                    ))}
                </div>
            </div>
            <canvas
                ref={canvas}
                tabIndex={0}
                role="application"
                aria-label="Penalty shoot-out. Move the aim with the arrow keys and shoot with Space."
                className="block w-full cursor-crosshair touch-none select-none outline-none focus-visible:shadow-[inset_0_0_0_2px_#8ab8e6]"
                style={{ aspectRatio: '800 / 450' }}
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#252a2f] px-4 py-3">
                <p className="text-sm text-[#9aa7b4]">{best ? `Your best: ${best} of ${KICKS}` : 'Mouse, touch, or arrow keys and Space'}</p>
                <div className="flex flex-wrap items-center gap-3">
                    {over && (
                        <button type="button" onClick={again} className={buttonClass('solid', 'sm')}>
                            <RotateCcw size={14} aria-hidden="true" /> Five more
                        </button>
                    )}
                    <a href={personalInfo.playUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[36px] items-center gap-1 text-sm text-[#8ab8e6] underline-offset-4 hover:underline">
                        Play the full 3D game <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </div>
    );
}
