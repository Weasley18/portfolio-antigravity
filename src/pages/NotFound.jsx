import { useLocation } from 'react-router-dom';
import PillLink from '../components/ui/PillLink';
import Swarm from '../components/ui/Swarm';
import { shapes } from '../lib/swarm/shapes';
import PenaltyCard from '../components/game/PenaltyCard';
import useHydrated from '../lib/useHydrated';

const NotFound = () => {
    const { pathname } = useLocation();
    const hydrated = useHydrated();
    return (
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <Swarm shape={shapes.lost} label="404, in dots" className="h-[clamp(8rem,34svh,20rem)] lg:col-span-2" />
            <div>
                <h1 className="mb-4 max-w-xl title-page">This page doesn’t exist.</h1>
                <p className="mb-8 max-w-md break-words text-lg leading-relaxed text-muted">
                    {hydrated && <>There is nothing at {pathname}. </>}The link may be from an older version of the site. Everything else is where you’d expect.
                </p>
                <div className="flex flex-wrap gap-3">
                    <PillLink to="/" variant="solid">
                        Back home
                    </PillLink>
                    <PillLink to="/work" variant="outline">
                        See the work
                    </PillLink>
                </div>
            </div>
            <PenaltyCard title="Or take a penalty" note="Five kicks on a Kolkata street. Mouse, touch or keyboard." />
        </div>
    );
};

export default NotFound;
