// The recovery rules from Vaani's design notes, as a small model that runs one
// simulated second at a time. Nothing here records or sends audio.
//
//   spoken     seconds of audio recorded so far
//   position   how far the speech API has heard
//   committed  audio up to here is transcribed and stored
//   base       the oldest audio the browser still holds

export const KEEP = 60; // the browser keeps up to a minute of audio
export const STREAM_OPEN = 45; // the server waits this long for the browser
export const NOTICE = 15; // a silent speech connection is noticed by then
const CATCH_UP = 7; // seconds of waiting audio handled per second

// Written for this page, in the way Vaani writes mixed speech
const LINES = [
    [8, 'आज हम backend architecture discuss करेंगे।'],
    [9, 'पहले network की बात करते हैं, क्योंकि वही सबसे पहले जाता है।'],
    [8, 'Train में signal चला जाए, तो भी recording चलती रहती है।'],
    [7, 'हर chunk का अपना number होता है।'],
    [9, 'Number देखकर server समझ जाता है कि हम कहाँ रुके थे।'],
    [9, 'जो audio अभी save नहीं हुआ, browser उसे संभालकर रखता है।'],
    [7, 'एक minute तक कुछ नहीं खोता।'],
    [9, 'उसके बाद transcript साफ़ बता देता है कि क्या छूट गया।'],
    [9, 'पहले database में save होता है, फिर screen पर दिखता है।'],
    [8, 'इसलिए काला text मतलब saved text।'],
    [9, 'कल की meeting 5 बजे है, please time पर आना।'],
    [8, 'बस, इतना ही। अब questions पूछिए।'],
];

export const script = LINES.reduce((all, [seconds, text], i) => {
    const start = i ? all[i - 1].end : 0;
    return [...all, { id: i, start, end: start + seconds, words: text.split(' ') }];
}, []);
export const LENGTH = script[script.length - 1].end;

export const initial = { spoken: 0, position: 0, committed: 0, base: 0, down: null, downFor: 0, items: [], log: [] };

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const formatTime = clock;
const say = (state, text, tone) => ({ ...state, log: [...state.log, { at: clock(state.spoken), text, tone }].slice(-6) });

// The words of a sentence heard between two times
const heard = (line, from, to) => line.words.filter((_, i) => {
    const t = line.start + ((i + 1) / line.words.length) * (line.end - line.start);
    return t > from && t <= to;
});

/** The sentence being spoken, as far as the speech API has heard it. */
export const interim = (state) => {
    const line = script.find((l) => state.position > l.start && state.position < l.end);
    return line ? heard(line, state.committed, state.position).join(' ') : '';
};

export const done = (state) => !state.down && state.committed >= LENGTH;
export const waiting = (state) => state.spoken - Math.max(state.committed, state.base);

export function tick(state) {
    let s = { ...state, spoken: Math.min(LENGTH, state.spoken + 1) };
    // Only the last minute is kept, connected or not
    if (s.spoken - s.committed > KEEP) {
        const base = s.spoken - KEEP;
        if (s.base <= s.committed) s = say(s, 'The outbox is full. The oldest audio is being dropped.', 'bad');
        s.base = base;
    }
    if (s.down) {
        s.downFor += 1;
        if (s.down === 'sarvam' && s.downFor === NOTICE) s = say(s, 'Pings go unanswered. The speech connection is dead.', 'warn');
        if (s.down === 'browser' && s.downFor === STREAM_OPEN) s = say(s, 'The server closes the stream it was holding open.', 'warn');
        return s;
    }
    s.position = Math.min(s.spoken, s.position + CATCH_UP);
    for (const line of script) {
        if (line.end <= s.committed || line.end > s.position) continue;
        const words = heard(line, s.committed, line.end);
        if (words.length) s.items = [...s.items, { id: `s${line.id}`, text: words.join(' '), partial: words.length < line.words.length }];
        s.committed = line.end;
    }
    return s;
}

const CUT = {
    browser: 'Your network is gone. The microphone keeps going.',
    server: 'The server restarted. Its memory is empty, the database is not.',
    sarvam: 'The speech API went silent, without closing the connection.',
};

export const cut = (state, where) => (state.down ? state : say({ ...state, down: where, downFor: 0 }, CUT[where], 'bad'));

export function restore(state) {
    if (!state.down) return state;
    const { down, downFor } = state;
    let s = { ...state, down: null, downFor: 0 };
    if (s.base > s.committed) {
        s.items = [...s.items, { id: `g${s.committed}`, gap: [s.committed, s.base] }];
        s = say(s, `Lost ${clock(s.committed)} to ${clock(s.base)}. The gap is written into the transcript.`, 'bad');
        s.committed = s.base;
        s.position = s.base;
        return s;
    }
    if (down === 'browser' && downFor < STREAM_OPEN) return say(s, 'Reconnected inside 45 seconds. The same sentence carries on.', 'good');
    s.position = s.committed;
    return say(s, `New stream. Replaying from ${clock(s.committed)}, the last saved position.`, 'good');
}
