// Small stores for choices that outlive a page. Theme and reading depth are kept
// on <html>, because index.html sets both before first paint.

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

/** A choice nothing needs before first paint, so it lives in storage alone. */
function savedStore(name, fallback) {
    const listeners = new Set();
    let value = null;
    return {
        subscribe(cb) {
            listeners.add(cb);
            return () => listeners.delete(cb);
        },
        get() {
            if (value === null) {
                try {
                    value = localStorage.getItem(name) ?? fallback;
                } catch {
                    value = fallback;
                }
            }
            return value;
        },
        getServer: () => fallback,
        set(next) {
            value = next;
            try {
                localStorage.setItem(name, next);
            } catch {
                // storage blocked: the choice still holds for this visit
            }
            listeners.forEach((cb) => cb());
        },
    };
}

export const soundStore = savedStore('key-sounds', 'off');
export const shortcutStore = savedStore('letter-shortcuts', 'on');
