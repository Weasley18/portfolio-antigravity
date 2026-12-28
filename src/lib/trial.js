import { MAX_QUESTIONS, openings, questions, speeches } from '../data/trial';

// The trial as a small state machine: opening, debate, questions, vote, verdict.
// Pure, so every path can be tested. Nothing depends on a timer.

export const initial = { phase: 'charge', spoken: 0, asked: [], verdict: null };
const script = [...openings, ...speeches];

export function reduce(state, event) {
    switch (event.type) {
        case 'next':
            if (state.phase === 'charge') return { ...state, phase: 'debate', spoken: 1 };
            if (state.phase === 'debate') return state.spoken < script.length ? { ...state, spoken: state.spoken + 1 } : { ...state, phase: 'questions' };
            if (state.phase === 'questions') return { ...state, phase: 'vote' };
            return state;
        case 'skip':
            return { ...state, phase: 'questions', spoken: script.length };
        case 'back':
            if (state.phase === 'verdict') return { ...state, phase: 'vote', verdict: null };
            if (state.phase === 'vote') return { ...state, phase: 'questions' };
            if (state.phase === 'questions') return state.asked.length ? { ...state, asked: state.asked.slice(0, -1) } : { ...state, phase: 'debate' };
            if (state.phase === 'debate') return state.spoken > 1 ? { ...state, spoken: state.spoken - 1 } : initial;
            return state;
        case 'ask':
            if (state.phase !== 'questions' || state.asked.length >= MAX_QUESTIONS || state.asked.includes(event.id)) return state;
            return questions.some((q) => q.id === event.id) ? { ...state, asked: [...state.asked, event.id] } : state;
        case 'vote':
            return state.phase === 'vote' ? { ...state, phase: 'verdict', verdict: event.verdict } : state;
        case 'reset':
            return initial;
        default:
            return state;
    }
}

/** Everything said so far, in order. */
export function transcript(state) {
    const said = state.phase === 'charge' ? [] : script.slice(0, state.spoken);
    const answers = state.asked.map((id) => questions.find((q) => q.id === id)).flatMap((q) => [{ by: 'you', text: q.q, cites: [] }, { by: q.to, text: q.a, cites: q.cites, exhibit: q.exhibit }]);
    return [...said, ...answers];
}

export const seenExhibits = (state) => [...new Set(transcript(state).map((l) => l.exhibit).filter(Boolean))];
export const SCRIPT_LENGTH = script.length;
