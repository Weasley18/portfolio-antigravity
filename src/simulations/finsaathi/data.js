// FinSaathi simulation data. The banks, people and shops are made up.
//
// The anomaly results are recorded, not written: `transactions` was run
// through the real detect_anomalies() in FinSaathi's ml-service (Isolation
// Forest), and through the fallback formula in mlService.ts (mean + 2σ per
// category). Tool names and fields follow backend/src/services/mcp.ts.

export const messages = [
    { id: 'debit', label: 'A card payment', text: 'Kaveri Bank: Rs 649.00 debited from A/c XX4821 on 12-Dec-26 to STREAMLY. Avl Bal Rs 29,242.00' },
    { id: 'credit', label: 'Salary', text: 'Nilgiri Bank: Your A/c XX7702 is credited with Rs 52,000.00 on 01-12-26 by NEFT ACME PVT LTD. Avl Bal Rs 58,240.00' },
    { id: 'both', label: 'Debited and credited', text: 'A/c XX4821 debited for Rs 1,150.00 on 05-Dec-26; RIVERSIDE GRILL credited. UPI:634512' },
    { id: 'otp', label: 'A one-time password', text: '482913 is your OTP to pay Rs 2,499 at ELECTROBAY. Do not share it with anyone. Kaveri Bank' },
    {
        id: 'odd',
        label: 'No rule fits',
        text: 'Spent 320 rupees at RAJU TEA STALL from your Kaveri Bank card, 9 Dec',
        llm: { type: 'EXPENSE', amount: 320, merchant: 'Raju Tea Stall', account: 'Unknown', balance: null, confidence: 0.6 },
    },
];

export const transactions = [
    ['2026-09-03', 12000, 'Housing', 'Kamala Nair'],
    ['2026-10-03', 12000, 'Housing', 'Kamala Nair'],
    ['2026-11-03', 12000, 'Housing', 'Kamala Nair'],
    ['2026-12-03', 12000, 'Housing', 'Kamala Nair'],
    ['2026-09-08', 240, 'Food', 'Tiffin Room'],
    ['2026-09-15', 310, 'Food', 'Dosa Corner'],
    ['2026-09-27', 420, 'Food', 'Tiffin Room'],
    ['2026-10-06', 275, 'Food', 'Dosa Corner'],
    ['2026-10-14', 360, 'Food', 'Greenleaf'],
    ['2026-10-28', 295, 'Food', 'Tiffin Room'],
    ['2026-11-05', 330, 'Food', 'Greenleaf'],
    ['2026-11-16', 410, 'Food', 'Dosa Corner'],
    ['2026-11-24', 285, 'Food', 'Tiffin Room'],
    ['2026-12-05', 1150, 'Food', 'Riverside Grill'],
    ['2026-12-09', 320, 'Food', 'Tiffin Room'],
    ['2026-09-11', 120, 'Transport', 'City Metro'],
    ['2026-10-09', 180, 'Transport', 'City Metro'],
    ['2026-10-22', 95, 'Transport', 'City Metro'],
    ['2026-11-12', 150, 'Transport', 'City Metro'],
    ['2026-11-28', 210, 'Transport', 'City Metro'],
    ['2026-12-08', 140, 'Transport', 'City Metro'],
    ['2026-09-19', 799, 'Shopping', 'Cotton House'],
    ['2026-10-17', 1299, 'Shopping', 'Page and Co'],
    ['2026-11-08', 950, 'Shopping', 'Cotton House'],
    ['2026-11-21', 1450, 'Shopping', 'Cotton House'],
    ['2026-12-11', 8499, 'Shopping', 'Electrobay'],
].map(([date, amount, category, merchant]) => ({ date, amount, category, merchant }));

// Recorded from ml-service/main.py on the list above
export const isolationForest = {
    model: 'Isolation Forest',
    flagged: [8499],
    notes: [
        'Flags ₹8,499 at Electrobay. It is an outlier, and more than 2.5 times the usual Shopping amount.',
        'Also warns that Shopping is 5.7 times its monthly average, and Food 1.5 times.',
        'Leaves the ₹12,000 rent alone, because it recurs every month.',
    ],
};

/** mlService.ts: flag anything above mean + 2 standard deviations for its category. */
export function meanPlusTwoSigma(list) {
    const groups = Object.groupBy ? Object.groupBy(list, (t) => t.category) : list.reduce((g, t) => ({ ...g, [t.category]: [...(g[t.category] ?? []), t] }), {});
    return Object.entries(groups).map(([category, items]) => {
        const mean = items.reduce((a, t) => a + t.amount, 0) / items.length;
        const sigma = Math.sqrt(items.reduce((a, t) => a + (t.amount - mean) ** 2, 0) / items.length);
        const threshold = mean + 2 * sigma;
        return { category, mean, threshold, flagged: items.filter((t) => t.amount > threshold) };
    });
}

const december = transactions.filter((t) => t.date.startsWith('2026-12'));
const spentOn = (category) => december.filter((t) => t.category === category).reduce((a, t) => a + t.amount, 0);
const INCOME = 52000;
const TRIP = 40000;
const spent = december.reduce((a, t) => a + t.amount, 0);
const left = INCOME - spent;
const FUND = { name: 'Emergency fund', current: 42000, target: 60000 };
const limits = { Housing: 12000, Food: 5000, Transport: 1500, Shopping: 4000 };

export const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export const question = 'Can I afford a ₹40k trip this month?';

export const toolCalls = [
    {
        id: 'tx',
        name: 'get_recent_transactions',
        rows: [
            ['salary in', inr(INCOME)],
            ['spent in December', inr(spent)],
            ['left', inr(left)],
        ],
    },
    {
        id: 'budget',
        name: 'get_budget_status',
        rows: Object.entries(limits).map(([c, limit]) => [c, `${inr(spentOn(c))} of ${inr(limit)}${spentOn(c) > limit ? ' · OVER_BUDGET' : ''}`]),
    },
    {
        id: 'goals',
        name: 'get_savings_goals',
        rows: [
            [FUND.name, `${inr(FUND.current)} of ${inr(FUND.target)}`],
            ['progress', `${((FUND.current / FUND.target) * 100).toFixed(1)}%`],
        ],
    },
];

export const answer = [
    { text: `Not from this month’s money. You earned ${inr(INCOME)} and have spent ${inr(spent)}, so ${inr(left)} is left.`, uses: ['tx'] },
    { text: `Shopping is already ${inr(spentOn('Shopping') - limits.Shopping)} over its budget.`, uses: ['budget'] },
    { text: `Covering the other ${inr(TRIP - left)} from your emergency fund would take it from ${inr(FUND.current)} to ${inr(FUND.current - (TRIP - left))}.`, uses: ['tx', 'goals'] },
];
