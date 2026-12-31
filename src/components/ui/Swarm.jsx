import { useEffect, useRef } from 'react';
import { addPlace } from '../../lib/swarm/places';
import Dots from './Dots';

/**
 * A place for the swarm. It shows the shape as a still picture, and hands over
 * to the live dots when they arrive.
 *
 *   auto   the dots come here when it is on screen
 *   want   the dots should come here now, for example because it is pointed at
 *   label  what the picture says. Without one it is decoration.
 *   grain  how many squares the still picture has along its longer side
 */
const Swarm = ({ shape, auto = true, want = false, label, grain, className = '', children, ...rest }) => {
    const el = useRef(null);
    const place = useRef(null);
    useEffect(() => {
        place.current = addPlace(el.current);
        return () => place.current.remove();
    }, []);
    useEffect(() => {
        place.current.set({ shape, auto, want });
    }, [shape, auto, want]);
    return (
        <div ref={el} role={label ? 'img' : undefined} aria-label={label} data-shape={shape.key} className={`swarm ${className}`} {...rest}>
            {children ?? <Dots shape={shape} grain={grain} />}
        </div>
    );
};

export default Swarm;
