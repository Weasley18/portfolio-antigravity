import { tallies } from '../../data/tallies';
import Swarm from '../ui/Swarm';

/** A case study's headline number, counted out by the swarm. */
const Tally = ({ slug, className = '' }) => {
    const tally = tallies[slug];
    if (!tally) return null;
    const [, , w, h] = tally.shape.box;
    return (
        <figure className={`max-w-4xl ${className}`}>
            <div style={{ maxWidth: `${Math.round((13 * w) / h)}rem` }}>
                {/* Wider than the column by the room the dots leave, so the first square lines up with the text */}
                <Swarm shape={tally.shape} className="-ml-[4.35%] w-[108.7%]" style={{ aspectRatio: `${w} / ${h}` }} />
            </div>
            <figcaption className="mt-5 max-w-prose leading-relaxed text-muted">{tally.text}</figcaption>
        </figure>
    );
};

export default Tally;
