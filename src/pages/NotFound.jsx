import { useLocation } from 'react-router-dom';
import PillLink from '../components/ui/PillLink';

const NotFound = () => {
    const { pathname } = useLocation();
    return (
        <div className="flex min-h-[60vh] flex-col justify-center py-12">
            <p className="mb-4 font-mono text-sm text-muted">
                <span className="text-accent">404</span> · GET {pathname}
            </p>
            <h1 className="mb-4 max-w-xl font-display text-4xl font-semibold tracking-tight md:text-5xl">This page doesn&apos;t exist.</h1>
            <p className="mb-8 max-w-md text-lg leading-relaxed text-muted">
                The link may be from an older version of the site. Everything else is where you&apos;d expect.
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
    );
};

export default NotFound;
