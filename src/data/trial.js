// "Harsh on trial", in the format of The Docket but fully scripted. Both
// counsel are invented. Every speech or answer that states a fact lists the
// evidence.js items behind it in `cites`, and the tests check that.

export const charge = 'That Harsh Ringsia is ready to ship on your backend team.';

export const counsel = {
    prosecution: { name: 'Counsel Vera Stone', side: 'Prosecution', persona: 'Reads the small print first.' },
    defence: { name: 'Advocate Theo Quill', side: 'Defence', persona: 'Answers with exhibits, not adjectives.' },
};

export const openings = [
    { by: 'prosecution', text: 'Vera Stone, for the prosecution. I have read his whole site, including the parts he hoped you would skim.', cites: [] },
    { by: 'defence', text: 'Theo Quill, for the defence. He left those parts in. That is rather my case.', cites: [] },
];

export const speeches = [
    { by: 'prosecution', text: 'He is a student. He graduates in 2027. His longest job is a ten-month internship. The charge says ready. I say early.', cites: ['degree', 'firedesk-apis'] },
    { by: 'defence', text: 'In those ten months he built 10+ APIs with role-based access and owned PostgreSQL schemas for 10+ modules. Latency fell by 40%. Exhibit A, please.', cites: ['firedesk-apis', 'firedesk-postgres'], exhibit: 'A' },
    { by: 'prosecution', text: 'Twenty-one out of twenty-four. Three of his eval cases were flagged, and he put the number on his home page.', cites: ['hirelens-evals'] },
    { by: 'defence', text: 'He did. Then he published why, next to three bugs he found in his own test harness. Exhibit B. Ask how many candidates show you that.', cites: ['hirelens-evals', 'hirelens-harness'], exhibit: 'B' },
    { by: 'prosecution', text: 'His Kubernetes and Terraform come from a project of his own. No customer was ever paged. His gate also missed one of fourteen planted flaws.', cites: ['secpipe-infra', 'secpipe-caught'] },
    { by: 'defence', text: 'It blocked the bad pull request in 1 minute 52 seconds, and he named the flaw it missed. You can plan around a gap you have been told about. Exhibit C.', cites: ['secpipe-block', 'secpipe-caught'], exhibit: 'C' },
];

export const exhibits = {
    A: { title: 'Ten months at Firedesk', evidence: 'firedesk-postgres' },
    B: { title: 'The three flagged cases', evidence: 'hirelens-evals' },
    C: { title: 'The blocked pull request', evidence: 'secpipe-block' },
    D: { title: 'The scan that lied', evidence: 'secpipe-failclosed' },
    E: { title: 'The sealed verdict', evidence: 'docket-seal' },
    F: { title: 'The jobs that never bill twice', evidence: 'hirelens-queue' },
};

export const MAX_QUESTIONS = 3;

export const questions = [
    { id: 'team', to: 'prosecution', q: 'Has he only ever worked alone?', a: 'His own projects are solo, and I would press him on that. At Firedesk he did ship React modules in Agile sprints, with demos to stakeholders.', cites: ['firedesk-react'] },
    { id: 'weak', to: 'prosecution', q: 'What is the weakest thing here?', a: 'Time served. Nothing on this site has run in production for years with other people depending on it. You would be betting on slope, not distance.', cites: ['degree'] },
    { id: 'claims', to: 'prosecution', q: 'Did you catch him exaggerating?', a: 'I tried. His results log lists two known gaps before I could. It is an irritating habit in a defendant.', cites: ['hirelens-evals', 'secpipe-caught'] },
    { id: 'gap', to: 'prosecution', q: 'What would he have to learn first?', a: 'Life after launch: on-call, a real cluster, old code he did not write. None of that is on the site.', cites: ['secpipe-infra'] },
    { id: 'mistake', to: 'defence', q: 'Tell me about a mistake he made.', a: 'His scanner passed a SQL injection because its target had died mid-scan. He traced it, and now silence counts as a failure. Exhibit D.', cites: ['secpipe-failclosed'], exhibit: 'D' },
    { id: 'llm', to: 'defence', q: 'Does he trust AI too much?', a: 'He does not trust it with a secret. In The Docket the verdict never enters a prompt, so no clever question can pull it out. Exhibit E.', cites: ['docket-seal'], exhibit: 'E' },
    { id: 'failure', to: 'defence', q: 'What happens when his systems fail?', a: 'Every HireLens job has 60 seconds and one retry, and the retry checks for a saved result first. Nobody pays for the same answer twice. Exhibit F.', cites: ['hirelens-queue'], exhibit: 'F' },
    { id: 'fast', to: 'defence', q: 'Does he pick things up quickly?', a: 'He built a 3D football game with hand-written physics in five hours, and won a coding contest against 200+ people. Judge for yourself.', cites: ['football-physics', 'codeflix'] },
];

export const verdicts = {
    ready: { label: 'Ready', title: 'The jury finds him ready.', body: 'Then the next step is short. Tell me what your team is building.', cta: 'email' },
    notReady: { label: 'Not ready', title: 'The jury finds him not ready. Yet.', body: 'Fair enough. If a requirement decided it, check me against the whole job description. It will show you the gaps too.', cta: 'fit' },
    hung: { label: 'Hung jury', title: 'The jury cannot agree.', body: 'Then call a witness. I will answer whatever the exhibits did not.', cta: 'email' },
};
