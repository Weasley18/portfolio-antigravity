// Two tiny stores kept on <html>, because index.html sets both before first
// paint: the theme, and how deep case studies open.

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
