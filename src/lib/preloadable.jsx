import { lazy, useState } from 'react';

/**
 * A code-split component that can also be loaded ahead of time. The server
 * preloads every page before rendering, and the browser preloads the current
 * page before hydrating, so neither ever shows a loading state for it.
 */
export function preloadable(load) {
    let Ready = null;
    const Lazy = lazy(async () => {
        const mod = await load();
        Ready = mod.default;
        return mod;
    });
    const Page = (props) => {
        const [Component] = useState(() => Ready || Lazy);
        return <Component {...props} />;
    };
    Page.preload = async () => {
        if (!Ready) Ready = (await load()).default;
        return Ready;
    };
    return Page;
}
