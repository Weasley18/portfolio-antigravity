import { useEffect, useRef } from 'react';
import { addEyes } from '../../lib/gaze';

const CENTRES = [472, 968];
const SIZE = { 1: 215, 2: 190, 3: 146, 4: 112 };

/** What one lens shows: a pupil, a word, a cross, or a closed happy eye. */
const Sign = ({ x, text }) => {
    if (text === '×') return <path d={`M${x - 62} 176 l124 124 m0 -124 l-124 124`} stroke="currentColor" strokeWidth="38" />;
    if (text === '^') return <path d={`M${x - 84} 272 q84 -118 168 0`} fill="none" stroke="currentColor" strokeWidth="32" strokeLinecap="round" />;
    const size = SIZE[text.length] ?? 84;
    return (
        <text x={x} y={238 + size * 0.345} fontSize={size} fontWeight="800" textAnchor="middle" fill="currentColor">
            {text}
        </text>
    );
};

/**
 * Harsh's glasses. With nothing to show, there are eyes behind them, and they
 * follow the visitor. Give them `lens` and each side shows a word instead.
 *
 *   arms    long arms that run off the page, for the large ones
 *   target  a function returning an element to watch instead of the pointer
 *   label   what they mean here. Without one they are decoration.
 */
const Glasses = ({ lens, arms = false, target, label, className = '', style }) => {
    const svg = useRef(null);
    const eyes = useRef(null);
    const watching = useRef(target);
    useEffect(() => {
        watching.current = target;
    });
    useEffect(() => addEyes(svg.current, eyes.current, () => watching.current?.()), []);

    return (
        <svg ref={svg} viewBox={arms ? '200 50 1040 376' : '236 56 968 364'} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={`glasses block ${className}`} style={style}>
            {arms && <path d="M-2600 0 L262 128 V178 L-2600 50 Z M4040 0 L1178 128 V178 L4040 50 Z" fill="var(--frame)" />}
            <path d="M660 176 C690 132 750 132 780 176 V226 C752 182 688 182 660 226 Z" fill="var(--frame)" />
            <path d="M300 66 H640 C680 66 700 92 696 132 L676 312 C668 376 622 410 560 410 H392 C324 410 282 372 272 308 L246 140 C240 94 262 66 300 66 Z M1140 66 H800 C760 66 740 92 744 132 L764 312 C772 376 818 410 880 410 H1048 C1116 410 1158 372 1168 308 L1194 140 C1200 94 1178 66 1140 66 Z" fill="var(--frame)" />
            <path d="M314 104 H626 C650 104 660 118 657 142 L640 304 C634 348 604 372 558 372 H396 C346 372 316 346 309 300 L286 148 C282 120 292 104 314 104 Z M1126 104 H814 C790 104 780 118 783 142 L800 304 C806 348 836 372 882 372 H1044 C1094 372 1124 346 1131 300 L1154 148 C1158 120 1148 104 1126 104 Z" fill="var(--lens)" />
            <g className="lids" style={{ visibility: lens ? 'hidden' : undefined }}>
                <g ref={eyes} className="eyes">
                    {CENTRES.map((x) => (
                        <g key={x}>
                            <circle className="pupil" cx={x} cy="238" r="84" fill="var(--pupil)" />
                            <circle cx={x + 32} cy="206" r="22" fill="var(--lens)" />
                        </g>
                    ))}
                </g>
            </g>
            {lens && (
                <g key={lens.join()} className="signs">
                    {CENTRES.map((x, i) => (
                        <Sign key={x} x={x} text={String(lens[i])} />
                    ))}
                </g>
            )}
        </svg>
    );
};

export default Glasses;
