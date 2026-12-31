// Writes public/deploy.json, the file behind the line in the site's footer,
// from what the gate actually produced. Refuses to write one for anything but
// a pass.
//   node scripts/ci/deploy-proof.mjs <gate output dir> <reports dir>
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [outDir, reportsDir] = process.argv.slice(2);
const json = async (file) => JSON.parse(await readFile(file, 'utf8'));
const { GITHUB_SHA, GITHUB_SERVER_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID } = process.env;

const gate = await json(join(outDir, 'gate-1.json'));
if (gate.outcome !== 'pass') {
    console.error(`the gate said "${gate.outcome}", so there is nothing to prove`);
    process.exit(1);
}

const { findings } = await json(join(outDir, 'findings.json'));
const open = findings.filter((f) => f.status !== 'fixed');
const metas = await Promise.all((await readdir(reportsDir)).filter((f) => f.endsWith('.meta.json')).map((f) => json(join(reportsDir, f))));
const scanners = metas
    .filter((m) => m.status === 'ok')
    // checkov runs once per kind of file, and reports under one name
    .map((m) => ({ name: m.tool.replace(/^checkov-.*/, 'checkov'), version: m.version }))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((s) => ({ ...s, findings: open.filter((f) => f.tool === s.name || f.tools?.includes(s.name)).length }));

const proof = {
    commit: GITHUB_SHA,
    builtAt: new Date().toISOString(),
    runUrl: `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}`,
    verdict: gate.outcome,
    scanners,
};
await writeFile('public/deploy.json', `${JSON.stringify(proof, null, 2)}\n`);
console.log(JSON.stringify(proof, null, 2));
