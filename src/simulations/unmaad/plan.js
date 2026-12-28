// The 2027 plan, ported from scripts/plan-model.mjs in the Unmaad repo.
// The first group was observed in the sample season. The rest is assumed.
export const observed = { avgDeal: 100000, cashShare: 20 / 24, warmWin: 24 / 48, warmQualifiedWin: 24 / 36, coldWin: 0 };
const pools = { sponsors: 24, warmLeft: 12, coldLeft: 6, stalled: 26 };
export const LAST_YEAR = 1682500; // simulated payments

export const base = { renew: 45, intros: 30, collect: 90, upsell: 1, warmHaircut: 0.5, coldRecovery: 0.1, titleSponsor: 0, coldTestWin: 0 };
export const stretch = { renew: 65, intros: 40, collect: 92, upsell: 1.15, warmHaircut: 0.75, coldRecovery: 0.25, titleSponsor: 1, coldTestWin: 0.01 };

export function plan(a) {
    const perDeal = observed.cashShare * observed.avgDeal;
    const streams = [
        { id: 'renew', label: 'Sponsors who come back', cash: pools.sponsors * (a.renew / 100) * perDeal * a.upsell },
        { id: 'intros', label: 'Warm introductions', cash: a.intros * observed.warmWin * perDeal },
        { id: 'leaks', label: 'Qualified and stalled brands', cash: (pools.warmLeft * observed.warmQualifiedWin * a.warmHaircut + (pools.stalled + pools.coldLeft) * a.coldRecovery) * perDeal },
        { id: 'title', label: 'Title sponsor', cash: a.titleSponsor * 1200000 },
        { id: 'cold', label: 'Cold outreach, 100 tests', cash: 100 * a.coldTestWin * perDeal },
    ];
    const signed = streams.reduce((n, s) => n + s.cash, 0);
    return { streams, signed, collected: signed * (a.collect / 100) };
}

export const lakh = (n) => `₹${(n / 100000).toFixed(1)}L`;
