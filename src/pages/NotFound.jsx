import { useLocation } from 'react-router-dom';
import PillLink from '../components/ui/PillLink';
import Glasses from '../components/ui/Glasses';
import PenaltyCard from '../components/game/PenaltyCard';
import useHydrated from '../lib/useHydrated';

const NotFound = () => {
    const { pathname } = useLocation();
    const hydrated = useHydrated();
    return (
        <div className="grid items-center gap-10 py-12 md:min-h-[60vh] lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div>
                <Glasses lens={['×', '×']} className="mb-8 h-24 w-auto md:h-32" />
                <h1 className="mb-4 max-w-xl font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.025em] md:text-6xl md:leading-none">This page doesn&apos;t exist.</h1>
                <p className="mb-8 max-w-md break-words text-lg leading-relaxed text-muted">
                    {hydrated && <>I looked for {pathname} and saw nothing. </>}The link may be from an older version of the site. Everything else is where you&apos;d expect.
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
            <PenaltyCard />
        </div>
    );
};

export default NotFound;
