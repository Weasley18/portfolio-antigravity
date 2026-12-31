// Recorded from the copilot in the Unmaad repo, using its local engine. The
// wording is its own. Answers that name brands are left out, because the sample
// data attaches real names to made-up outcomes.
export const answers = [
    {
        id: 'behind',
        asOf: '20 March 2025',
        q: 'Why are we behind on partnerships?',
        a: 'At 2025-03-20, 19 of 28 partnerships are confirmed, with 23 days left. The remaining pace is 2.7 deals per week. 19 stalled deals are worth ₹9,10,000. 17 qualified brands have no deal, including 12 from warm channels.',
        evidence: ['confirmed: 19 of 28', 'deals needed per week: 2.7', 'stalled value: ₹9,10,000'],
        sample: 19,
    },
    {
        id: 'warm',
        asOf: '11 April 2025',
        q: 'Compare warm vs cold',
        a: 'warm: 24 won of 25 closed (96% win rate), ₹22,40,000 confirmed, ₹0 open. cold: 0 won of 7 closed (0% win rate), ₹0 confirmed, ₹14,40,000 open (directional, under 10 closed deals).',
        evidence: ['warm win rate: 96%', 'cold win rate: 0%'],
        sample: 32,
    },
    {
        id: 'forecast',
        asOf: '20 March 2025',
        q: 'What is the forecast?',
        a: 'Committed ₹6,38,000, base ₹10,08,076, stretch ₹18,62,212. Expected collections use stage and channel win rates, payment timing and the on-time payment assumption.',
        evidence: ['committed: ₹6,38,000', 'base: ₹10,08,076', 'stretch: ₹18,62,212'],
        sample: 19,
    },
    {
        id: 'renew',
        asOf: '20 March 2025',
        q: 'Which of these sponsors will renew next year?',
        a: 'The data cannot support that conclusion.',
        missing: 'Renewal history and post-festival results are needed.',
    },
    {
        id: 'lost',
        asOf: '11 April 2025',
        q: 'Why did we lose deals?',
        a: 'The data cannot support that conclusion.',
        missing: 'Lost reasons are only recorded once call insights exist; the 2025 data has none.',
    },
];
