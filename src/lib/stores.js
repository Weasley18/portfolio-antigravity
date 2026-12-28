// Theme and reading depth are kept on <html>, because index.html sets both
// before first paint.

function attributeStore(name, fallback) {
    const listeners = new Set();
    const attr = `data-${name}`;
    return {
        subscribe(cb) {
            listeners.add(cb);
            return () => listeners.delete(cb);
        },
        get: () => document.documentElement.getAttribute(attr) || fallback,
        getServer: () => fallback,
        set(value) {
            document.documentElement.setAttribute(attr, value);
            try {
                localStorage.setItem(name, value);
            } catch {
                // storage blocked: the choice still holds for this visit
            }
            listeners.forEach((cb) => cb());
        },
    };
}

export const themeStore = attributeStore('theme', 'light');
export const depthStore = attributeStore('depth', '5min');

// The project being looked at on the home page. It tints the whole page, so the
// layout has to know.
let looking = null;
const lookers = new Set();
export const lookStore = {
    subscribe(cb) {
        lookers.add(cb);
        return () => lookers.delete(cb);
    },
    get: () => looking,
    getServer: () => null,
    set(slug) {
        if (slug === looking) return;
        looking = slug;
        lookers.forEach((cb) => cb());
    },
};
