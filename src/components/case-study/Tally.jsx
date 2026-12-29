import { tallies } from '../../data/tallies';
import Swarm from '../ui/Swarm';

/** A case study's headline number, counted out by the swarm. */
const Tally = ({ slug, className = '' }) => {
    const tally = tallies[slug];
    if (!tally) return null;
    const [, , w, h] = tally.shape.box;
    return (
        <figure className={`max-w-4xl ${className}`}>
            <Swarm shape={tally.shape} className="-ml-[4%] w-full" style={{ aspectRatio: `${w} / ${h}`, maxWidth: `${Math.round((13 * w) / h)}rem` }} />
            <figcaption className="mt-5 max-w-prose leading-relaxed text-muted">{tally.text}</figcaption>
        </figure>
    );
};

export default Tally;
