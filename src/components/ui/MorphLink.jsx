import { Link, useNavigate } from 'react-router-dom';
import { pages } from '../../routes';
import { morphTo } from '../../lib/viewTransition';

const { Page: CaseStudy } = pages.find((p) => p.path === '/work/:slug');

/** A link to a case study whose title glides into place where browsers allow it. */
const MorphLink = ({ to, onClick, ...rest }) => {
    const navigate = useNavigate();
    return (
        <Link
            to={to}
            onClick={(e) => {
                onClick?.(e);
                if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                morphTo(() => navigate(to), CaseStudy.preload, e.currentTarget.querySelector('[data-morph-title]'));
            }}
            {...rest}
        />
    );
};

export default MorphLink;
