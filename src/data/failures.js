// What visitors can break in each architecture diagram. Keys are the part ids
// from caseStudies.js. Only failures the case studies or the repos document are
// listed, so a part without an entry can't be broken.
//
// Each step names the part it happens in, so the diagram can follow along.
// `tone` on a step: bad (it broke), warn (it coped), good (recovered).

export const failures = {
    hirelens: {
        rag: [
            {
                id: 'llm-503',
                state: 'LLM returns a 503',
                steps: [
                    { at: 'api', text: 'The request passes validation and joins the queue.' },
                    { at: 'queue', text: 'A worker picks the job up. Its 60-second budget starts.' },
                    { at: 'rag', text: 'The LLM provider answers 503.', tone: 'bad' },
                    { at: 'queue', text: 'BullMQ waits 5 seconds and retries once.', tone: 'warn' },
                    { at: 'rag', text: 'Still 503, so the job fails.', tone: 'bad' },
                    { at: 'redis', text: 'The résumé and job description are deleted straight away.' },
                ],
                outcome: { tone: 'warn', title: 'A clean failure', body: 'You see an error, not a spinner that never ends. The log keeps the reason and the time, never the documents.' },
            },
            {
                id: 'llm-slow',
                state: 'LLM is slow',
                steps: [
                    { at: 'queue', text: 'The job starts with 60 seconds to spend.' },
                    { at: 'rag', text: 'The provider takes most of it.', tone: 'bad' },
                    { at: 'queue', text: 'Fewer than 10 seconds are left, too few for another try.', tone: 'warn' },
                ],
                outcome: { tone: 'warn', title: 'It stops on time', body: 'A retry that cannot finish is not started, so the job fails inside its budget.' },
            },
            {
                id: 'llm-schema',
                state: 'LLM breaks the schema',
                steps: [
                    { at: 'rag', text: 'The model streams its JSON, and one field is the wrong shape.', tone: 'bad' },
                    { at: 'api', text: 'The whole answer is checked against the shared JSON Schema and refused.', tone: 'warn' },
                    { at: 'rag', text: 'There is time left, so the model gets one more try.' },
                    { at: 'api', text: 'This one passes.', tone: 'good' },
                ],
                outcome: { tone: 'good', title: 'You never see the bad draft', body: 'A draft that breaks the schema is never shown as a result.' },
            },
        ],
        queue: [
            {
                id: 'double-run',
                state: 'A finished job runs again',
                steps: [
                    { at: 'queue', text: 'A retry starts for a job that had already saved its result.', tone: 'bad' },
                    { at: 'queue', text: 'It looks for a saved result before doing anything else.', tone: 'warn' },
                    { at: 'api', text: 'The saved result is returned.', tone: 'good' },
                ],
                outcome: { tone: 'good', title: 'Nobody pays twice', body: 'The model is not called again, so the same answer is never billed twice.' },
            },
        ],
    },

    'the-docket': {
        ws: [
            {
                id: 'worker-dies',
                state: 'A worker dies',
                steps: [
                    { at: 'ws', text: 'The worker holding your WebSocket goes down.', tone: 'bad' },
                    { at: 'ws', text: 'You reconnect and land on a different worker.', tone: 'warn' },
                    { at: 'redis', text: 'It subscribes to the same lobby through Redis pub/sub.' },
                    { at: 'seal', text: 'The serializer builds your view, with the verdict still left out.', tone: 'good' },
                ],
                outcome: { tone: 'good', title: 'The trial goes on', body: 'No lobby belongs to a worker, so any of them can serve it.' },
            },
        ],
        graph: [
            {
                id: 'restart',
                state: 'The server restarts',
                steps: [
                    { at: 'graph', text: 'The process stops in the middle of the debate.', tone: 'bad' },
                    { at: 'sqlite', text: 'State was checkpointed to SQLite after the last turn.', tone: 'warn' },
                    { at: 'graph', text: 'LangGraph loads the checkpoint and carries on from there.', tone: 'good' },
                ],
                outcome: { tone: 'good', title: 'It picks up where it was', body: 'State is saved after every turn, so a restart picks the trial up where it was.' },
            },
        ],
    },

    secpipe: {
        gate: [
            {
                id: 'silent',
                state: 'The scan target goes silent',
                steps: [
                    { at: 'infra', text: 'ZAP is scanning when the app stops answering.', tone: 'bad' },
                    { at: 'gate', text: 'Before trusting the report, the gate asks for GET /healthz.', tone: 'warn' },
                    { at: 'gate', text: 'No answer. That is an error, exit code 2.', tone: 'bad' },
                ],
                outcome: { tone: 'good', title: 'Blocked', body: 'This once passed a planted SQL injection. Now silence counts as a failure.' },
            },
        ],
        infra: [
            {
                id: 'unsigned',
                state: 'Someone deploys an unsigned image',
                steps: [
                    { at: 'infra', text: 'An image that skipped the gate is sent to the cluster.', tone: 'bad' },
                    { at: 'infra', text: 'Kyverno looks for a Cosign signature and finds none.', tone: 'warn' },
                ],
                outcome: { tone: 'good', title: 'Refused', body: 'Only signed images are admitted, so there is no way round the gate.' },
            },
        ],
    },

    finsaathi: {
        ml: [
            {
                id: 'ml-down',
                state: 'The Python service is down',
                steps: [
                    { at: 'api', text: 'The API asks for unusual spending.' },
                    { at: 'ml', text: 'The Python service does not answer.', tone: 'bad' },
                    { at: 'api', text: 'The API falls back to a simple average plus two standard deviations.', tone: 'warn' },
                ],
                outcome: { tone: 'warn', title: 'Cruder, but working', body: 'The fallback misses things the model would catch. The simulation below shows one.' },
            },
        ],
        api: [
            {
                id: 'sms-unknown',
                state: 'An SMS matches no rule',
                steps: [
                    { at: 'api', text: 'A bank message arrives, and no rule can read the amount.', tone: 'bad' },
                    { at: 'api', text: 'It is not a one-time password or a promotion, so it goes to the LLM.', tone: 'warn' },
                    { at: 'pg', text: 'The transaction is saved with 0.60 confidence.', tone: 'good' },
                ],
                outcome: { tone: 'good', title: 'Read, with a caveat', body: 'Anything the LLM reads is marked as less certain than what the rules read.' },
            },
        ],
    },
};
