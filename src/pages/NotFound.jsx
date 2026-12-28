import { useLocation } from 'react-router-dom';
import PillLink from '../components/ui/PillLink';
import KeyCap from '../components/ui/KeyCap';
import PenaltyCard from '../components/game/PenaltyCard';
import useHydrated from '../lib/useHydrated';

const NotFound = () => {
    const { pathname } = useLocation();
    const hydrated = useHydrated();
    return (
        <div className="grid items-center gap-10 py-12 md:min-h-[60vh] lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div>
                <div className="mb-6 flex gap-2.5" aria-hidden="true">
                    {['4', '0', '4'].map((n, i) => (
                        <KeyCap key={i} className="h-16 w-16 text-3xl">
                            {n}
                        </KeyCap>
                    ))}
                </div>
                <h1 className="mb-4 max-w-xl font-display text-6xl font-black leading-[0.88] md:text-8xl">This page doesn&apos;t exist.</h1>
                <p className="mb-8 max-w-md break-words text-lg leading-relaxed text-muted">
                    {hydrated && <>There is no key for {pathname}. </>}The link may be from an older version of the site. Everything else is where you&apos;d expect.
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
