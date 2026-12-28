import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metaFor, SITE } from '../../lib/meta';

/**
 * Keeps the tab title, description and canonical link right during in-app
 * navigation. The first page already has them in its HTML.
 */
const PageMeta = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        const meta = metaFor(pathname);
        document.title = meta.title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
        document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE}${meta.path}`);
    }, [pathname]);
    return null;
};

export default PageMeta;
