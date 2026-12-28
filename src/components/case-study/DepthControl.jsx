import { depthStore } from '../../lib/stores';

const DEPTHS = [
    { id: '30s', label: '30 seconds' },
    { id: '5min', label: '5 minutes' },
    { id: 'full', label: 'Everything' },
];

/** How much of the case study to show. The text is always in the page; CSS hides it. */
const DepthControl = ({ depth }) => (
    <div role="group" aria-label="How much time do you have?" className="js-only flex shrink-0 gap-1.5">
        {DEPTHS.map((d) => (
            <button
                key={d.id}
                type="button"
                aria-pressed={depth === d.id}
                onClick={() => depthStore.set(d.id)}
                className={`press h-9 whitespace-nowrap px-3 text-[15px] font-bold leading-none ${depth === d.id ? 'press-solid' : ''}`}
            >
                {d.label}
            </button>
        ))}
    </div>
);

export default DepthControl;
