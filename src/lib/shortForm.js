const SENTENCE = /^.+?(?<!\be\.g|\bi\.e|\bvs)[.!?]["”)]?(?=\s+[A-Z"“(])/s;

/**
 * Splits a paragraph into an opening and the rest, for the 5-minute reading
 * depth. A very short first sentence keeps the one after it, so the opening
 * always says something. "e.g." and names like "Node.js" don't end a sentence.
 */
export function shortForm(text) {
    let head = text.match(SENTENCE)?.[0] ?? text;
    if (head.length < 60) {
        const tail = text.slice(head.length).trimStart();
        const next = tail.match(SENTENCE)?.[0] ?? tail;
        head = next ? `${head} ${next}` : head;
    }
    return [head, text.slice(head.length).trimStart()];
}
