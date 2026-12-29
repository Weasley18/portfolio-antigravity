import { useState } from 'react';
import { personalInfo } from '../../data/personalInfo';
import { picture } from '../../lib/swarm/shapes';
import Swarm from './Swarm';

// The square of the photograph with the face in it, as shares of its size
const dotted = picture(personalInfo.image, [0, 0.145, 1, 0.5625]);

/** The photograph, which the visitor can swap for the same one made of dots. */
const Portrait = () => {
    const [dots, setDots] = useState(false);
    return (
        <div className="mx-auto w-56 sm:mx-0 sm:w-full">
            <Swarm shape={dotted} auto={false} want={dots} className="aspect-square overflow-hidden">
                <img src={personalInfo.image} alt="Portrait of Harsh Ringsia" width="675" height="1200" loading="eager" decoding="async" className="h-full w-full object-cover object-[50%_33%]" />
            </Swarm>
            <button type="button" aria-pressed={dots} onClick={() => setDots(!dots)} className="js-only press mt-4 min-h-[44px] w-full px-4 font-semibold">
                Turn me into dots
            </button>
        </div>
    );
};

export default Portrait;
