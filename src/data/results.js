// The results log in the home hero. Every figure is from the case studies, and
// each row links to the section that explains it.
export const results = [
    { project: 'hirelens', check: 'eval suite', result: '21/24 cases', status: 'gap', label: '3 flagged', to: '/work/hirelens#what-broke' },
    { project: 'hirelens', check: 'CI tests', result: '117 passing', status: 'pass', label: 'pass', to: '/work/hirelens#overview' },
    { project: 'secpipe', check: 'planted flaws', result: '13/14 caught', status: 'gap', label: '1 known gap', to: '/work/secpipe#what-broke' },
    { project: 'secpipe', check: 'findings', result: '11,223 → 7,516', status: 'pass', label: 'deduped', to: '/work/secpipe#how-it-works' },
    { project: 'secpipe', check: 'vulnerable PR', result: '< 2 min', status: 'block', label: 'blocked', to: '/work/secpipe#what-broke' },
    { project: 'docket', check: 'pytest + WS e2e', result: '30 cases', status: 'pass', label: 'pass', to: '/work/the-docket#architecture' },
];
