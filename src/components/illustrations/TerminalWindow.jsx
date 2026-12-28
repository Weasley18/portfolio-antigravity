const TONE_CLASSES = {
    prompt: "text-[#8ab8e6]",
    pass: "text-[#3fbf86]",
    warn: "text-[#e3b341]",
    comment: "text-[#9aa7b4]",
    plain: "text-[#9aa7b4]",
};

/**
 * A terminal-style log panel with a scan-log style body and a blinking
 * cursor on the final line. Used as RedRetail's hero.
 */
const TerminalWindow = ({ title, lines = [] }) => (
    <div className="rounded-lg border border-[#252a2f] bg-[#0a0e11] text-[#e9f3fe] overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#252a2f]">
            <span className="font-mono text-xs text-[#9aa7b4] truncate">{title}</span>
        </div>
        <pre tabIndex={0} role="region" aria-label={title} className="px-4 md:px-5 py-4 overflow-x-auto text-[13px] md:text-sm leading-relaxed font-mono">
            {lines.map((line, i) => (
                <div key={i} className={TONE_CLASSES[line.tone] || TONE_CLASSES.plain}>
                    {line.text || " "}
                    {i === lines.length - 1 && (
                        <span className="blinking-cursor text-white">▍</span>
                    )}
                </div>
            ))}
        </pre>
    </div>
);

export default TerminalWindow;
