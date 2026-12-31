// Where the swarm can go. A place is an element on the page and the shape to
// make there. Components register places. The engine, which loads later, decides
// which one the dots are at. Nothing here needs a browser.
export const places = new Set();
const listeners = new Set();
let order = 0;

const tell = (what) => listeners.forEach((fn) => fn(what));

export function onPlaces(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

/** `auto` places attract the dots when they are on screen. Others only when `want` is set. */
export function addPlace(el) {
    const place = { el, shape: null, auto: false, want: 0 };
    places.add(place);
    return {
        set({ shape, auto, want }) {
            place.shape = shape;
            place.auto = auto;
            place.want = want ? place.want || ++order : 0;
            tell({ place });
        },
        remove() {
            places.delete(place);
            tell({ gone: place });
        },
    };
}

/** Throws the dots outward from where they are now. */
export const burst = (power = 1) => tell({ burst: power });

/** The page is about to change. The dots should stay where the visitor sees them. */
export const changePage = () => tell({ page: true });
