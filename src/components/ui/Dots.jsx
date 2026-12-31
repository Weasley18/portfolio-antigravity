import { useId } from 'react';

const INK = { mark: 'var(--dot-mark)', pale: 'var(--dot-back)' };

/**
 * A shape as a still picture made of squares. It is in the page from the start,
 * and it is what stays when the swarm is somewhere else. `grain` is how many
 * squares fit along the longer side, so small pictures want fewer.
 */
const Dots = ({ shape, grain = 48, className = '' }) => {
    const id = `d${useId().replace(/[^\w-]/g, '')}`;
    if (!shape.ops) return null; // words and photographs only exist in the live swarm
    const [x, y, w, h] = shape.box;
    // Words run the whole width of the page, so they need fewer squares on a phone
    const sizes = w > h * 2.6 ? [{ cell: w / 84, at: 'sm:hidden' }, { cell: w / 160, at: 'hidden sm:block' }] : [{ cell: Math.max(w, h) / grain }];
    const tones = [undefined, 'mark', 'pale'].filter((t) => shape.ops.some((op) => !op.cut && op.tone === t));
    return (
        <svg viewBox={shape.box.join(' ')} preserveAspectRatio="xMidYMid meet" aria-hidden="true" className={`dots block h-full w-full ${className}`}>
            <defs>
                {tones.map((t, i) =>
                    sizes.map(({ cell }, s) => (
                        <pattern key={`${i}${s}`} id={`${id}p${i}${s}`} width={cell} height={cell} patternUnits="userSpaceOnUse">
                            <rect width={cell * 0.7} height={cell * 0.7} fill={INK[t] ?? 'var(--dot-front)'} />
                        </pattern>
                    ))
                )}
                {tones.map((t, i) => (
                    <mask key={i} id={`${id}m${i}`} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
                        {shape.ops.map((op, j) => {
                            const paint = !op.cut && op.tone === t ? '#fff' : '#000';
                            return op.w ? <path key={j} d={op.d} fill="none" stroke={paint} strokeWidth={op.w} strokeLinecap={op.cap ?? 'round'} strokeLinejoin="round" /> : <path key={j} d={op.d} fill={paint} />;
                        })}
                    </mask>
                ))}
            </defs>
            {tones.map((t, i) =>
                sizes.map(({ at }, s) => <rect key={`${i}${s}`} className={at} x={x} y={y} width={w} height={h} fill={`url(#${id}p${i}${s})`} mask={`url(#${id}m${i})`} />)
            )}
        </svg>
    );
};

export default Dots;
