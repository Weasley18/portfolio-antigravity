import { tally } from '../lib/swarm/shapes';

// The headline number of each case study, counted out in squares. Every count
// is stated in the case study itself, and the tests compare the two.
export const tallies = {
    hirelens: {
        shape: tally('hirelens', [{ n: 24, hot: 3 }], 3),
        text: 'Every square is one eval case. The three in pink were flagged.',
    },
    vaani: {
        shape: tally('vaani', [{ n: 230, hot: 13, scatter: true }], 7),
        text: 'Every square is a word somebody said in mixed Hindi and English. The 13 in pink came out wrong. That is the 5.7%, on a small sample.',
    },
    'the-docket': {
        shape: tally('the-docket', [{ n: 30 }], 3),
        text: 'Every square is a test. None are pink, because all 30 pass.',
    },
    secpipe: {
        shape: tally('secpipe', [{ n: 14, hot: 1 }], 2),
        text: 'Every square is a flaw I planted. The one in pink got past all the scanners.',
    },
    unmaad: {
        shape: tally('unmaad', [{ n: 48, hot: 24 }, { n: 321 }], 9),
        text: 'Every square is an attempt to sign a sponsor: 48 warm ones on the left, 321 cold ones on the right. Pink ones became deals. This is sample data.',
    },
    finsaathi: {
        shape: tally('finsaathi', [{ n: 12, hot: 1 }], 2),
        text: 'Every square is a language the app works in. The pink one is English, and the other 11 are Indian.',
    },
    'para-football': {
        shape: tally('para-football', [{ n: 5 }], 1),
        text: 'Every square is an hour. That is the whole build.',
    },
};
