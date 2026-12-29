import { useId } from 'react';

const INK = { mark: 'var(--dot-mark)', pale: 'var(--dot-back)' };

/**
 * A shape as a still picture made of squares. It is in the page from the start,
 * and it is what stays when the swarm is somewhere else.
 */
const Dots = ({ shape, className = '' }) => {
    const id = `d${useId().replace(/[^\w-]/g, '')}`;
    if (!shape.ops) return null; // words and photographs only exist in the live swarm
    const [x, y, w, h] = shape.box;
    const cell = w > h * 2.6 ? w / 170 : Math.max(w, h) / 54; // about five pixels at the sizes they are used
    const tones = [undefined, 'mark', 'pale'].filter((t) => shape.ops.some((op) => !op.cut && op.tone === t));
    return (
        <svg viewBox={shape.box.join(' ')} preserveAspectRatio="xMidYMid meet" aria-hidden="true" className={`dots block h-full w-full ${className}`}>
            <defs>
                {tones.map((t, i) => (
                    <pattern key={i} id={`${id}p${i}`} width={cell} height={cell} patternUnits="userSpaceOnUse">
                        <rect width={cell * 0.66} height={cell * 0.66} fill={INK[t] ?? 'var(--dot-front)'} />
                    </pattern>
                ))}
                {tones.map((t, i) => (
                    <mask key={i} id={`${id}m${i}`} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
                        {shape.ops.map((op, j) => {
                            const paint = !op.cut && op.tone === t ? '#fff' : '#000';
                            return op.w ? <path key={j} d={op.d} fill="none" stroke={paint} strokeWidth={op.w} strokeLinecap={op.cap ?? 'round'} strokeLinejoin="round" /> : <path key={j} d={op.d} fill={paint} />;
                        })}
                    </mask>
                ))}
            </defs>
            {tones.map((t, i) => (
                <rect key={i} x={x} y={y} width={w} height={h} fill={`url(#${id}p${i})`} mask={`url(#${id}m${i})`} />
            ))}
        </svg>
    );
};

export default Dots;
