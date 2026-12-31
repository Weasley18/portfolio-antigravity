// Achievements and extracurriculars, split the way the site splits them:
// trophies + ratings + certifications on /achievements, leadership and
// community work on /extracurricular. Every fact is from the resume.

// Contests and hackathons.
export const wins = [
    {
        id: "codeflix",
        rank: "1st",
        title: "Codeflix 6.0",
        org: "Google Developers Club, RNSIT",
        stat: "200+",
        statLabel: "participants",
        body: "First place in the Google Developers Club’s competitive-coding contest, ahead of 200+ participants.",
    },
    {
        id: "schema",
        rank: "1st",
        title: "Schema Showdown",
        org: "Dept. of CSE-CY, RNSIT",
        stat: "70+",
        statLabel: "participants",
        body: "First place in the department’s SQL competition, ahead of 70+ participants.",
    },
    {
        id: "hackathons",
        rank: "10+",
        title: "Hackathons",
        org: "Including Google Solution Challenge 2025",
        body: "More than ten so far. For Google Solution Challenge 2025 we built DHENU, a multilingual AI app on Google Cloud.",
        link: "/work/dhenu",
    },
];

export const ratings = [
    { site: "LeetCode", rating: 1768, label: "Contest rating", lines: [{ k: "Best rank in a contest", v: "704" }, { k: "Problems solved", v: "220+" }] },
    { site: "CodeChef", rating: 1841, label: "Peak rating", stars: 4 },
];

export const certifications = [
    {
        name: "Machine Learning Specialization",
        issuer: "DeepLearning.AI",
        detail: "A multi-course machine learning specialization from DeepLearning.AI.",
    },
    {
        name: "Google Cybersecurity Specialization",
        issuer: "Google",
        detail: "Network security, plus risk, asset, threat and vulnerability management.",
    },
    {
        name: "Introduction to Back‑End Development",
        issuer: "Meta",
        detail: "Built 5 full-stack web apps along the way.",
    },
];

// /extracurricular
export const maverick = {
    event: "Maverick 2025",
    host: "RNS MBA’s flagship startup event",
    steps: [
        { label: "Round 1", note: "Elimination" },
        { label: "Round 2", note: "Elimination" },
        { label: "Round 3", note: "Elimination" },
        { label: "Top 8", note: "Finalist" },
        { label: "The pitch", note: "6 investors" },
    ],
    body: "Took a startup idea through three elimination rounds to finish in the Top 8, then pitched it live to six angel investors.",
};

export const workshops = {
    count: 200,
    topics: ["GitHub", "Competitive coding"],
    body: "Invited speaker for GitHub and competitive-coding workshops, mentoring 200+ batchmates and juniors.",
};

export const munsoc = {
    org: "RNSIT MUNSoc",
    body: "Held multiple key organising roles across RNSIT MUNSoc (Model United Nations Society) events.",
};
