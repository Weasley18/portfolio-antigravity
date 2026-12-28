// How each main project looks through the glasses.
//
//   lens    what the two lenses show, left and right
//   tint    its colour on white
//   glow    the same colour in dark mode
//   ground  the page seen through it, light and dark
//   line    what the home page says about it
export const looks = {
    hirelens: {
        lens: ['21', '24'],
        tint: '#1d3fc4',
        glow: '#a9bdff',
        ground: ['#b4c6ff', '#101a4a'],
        line: 'Checks a résumé against a job and quotes the line behind every claim. 21 of 24 evals passed, and the page says what happened to the other three.',
    },
    vaani: {
        lens: ['आ', 'A'],
        tint: '#0a5f51',
        glow: '#6fe3c8',
        ground: ['#9fe8d0', '#052b26'],
        line: 'Writes down Hindi and English the way you mix them, live. It is running now, with no sign-up.',
    },
    'the-docket': {
        lens: ['For', 'Not'],
        tint: '#6a2bd9',
        glow: '#c9b0ff',
        ground: ['#d2bfff', '#22104a'],
        line: 'Two AI lawyers argue the case and human jurors decide it. The AI is never told the verdict, so it cannot leak it.',
    },
    secpipe: {
        lens: ['×', '×'],
        tint: '#b3240d',
        glow: '#ff9d88',
        ground: ['#ffb8a6', '#38100a'],
        line: 'Eighteen security scanners behind one gate. If a scan goes quiet, the pull request is blocked too.',
    },
    unmaad: {
        lens: ['321', '0'],
        tint: '#8a3c00',
        glow: '#ffbf6b',
        ground: ['#ffcf8a', '#331c05'],
        line: '321 cold attempts, no deals. A sample season of festival sponsorship data, turned into next season’s plan.',
    },
    finsaathi: {
        lens: ['₹', '₹'],
        tint: '#0b5f2e',
        glow: '#b2e06f',
        ground: ['#c3ea8c', '#132b0c'],
        line: 'Money advice that leaves the arithmetic to Python and the talking to the LLM.',
    },
    'para-football': {
        lens: ['5', 'hrs'],
        tint: '#a3125f',
        glow: '#ff9fcb',
        ground: ['#ffbddb', '#360c27'],
        line: 'Kolkata street football in a browser tab. It took five hours and uses no asset files.',
    },
};

/** Custom properties for one project's colours. `.tinted` in index.css picks the right pair. */
export const lookStyle = (slug) => {
    const look = looks[slug];
    return look && { '--tint-light': look.tint, '--tint-dark': look.glow, '--ground-light': look.ground[0], '--ground-dark': look.ground[1] };
};
