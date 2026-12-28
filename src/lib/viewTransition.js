// A small wrapper over the browser's View Transitions API. Opening a case
// study moves its title into place. Browsers without the API, and visitors who
// prefer reduced motion, get an ordinary navigation.

let morphing = false;
export const isMorphing = () => morphing;

export function morphTo(navigate, preload, titleEl) {
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        navigate();
        return;
    }
    preload().then(() => {
        const from = window.location.pathname;
        if (titleEl) titleEl.style.viewTransitionName = 'project-title';
        morphing = true;
        const transition = document.startViewTransition(
            () =>
                new Promise((resolve) => {
                    navigate();
                    const started = performance.now();
                    // Resolve once React has put the new page on screen
                    const wait = () => {
                        const h1 = document.querySelector('main h1[data-morph]');
                        if ((window.location.pathname !== from && h1) || performance.now() - started > 800) {
                            if (titleEl) titleEl.style.viewTransitionName = '';
                            resolve();
                        } else setTimeout(wait, 16);
                    };
                    wait();
                }),
        );
        transition.finished.finally(() => {
            morphing = false;
        });
    });
}
