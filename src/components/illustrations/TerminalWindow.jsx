const TONE_CLASSES = {
    prompt: "text-[#b9b8ff]",
    pass: "text-[#5fdca6]",
    warn: "text-[#ffd257]",
    comment: "text-case-muted",
    plain: "text-case-muted",
};

/**
 * A terminal-style log panel with a scan-log style body and a blinking
 * cursor on the final line. Used as RedRetail's hero.
 */
const TerminalWindow = ({ title, lines = [] }) => (
    <div className="overflow-hidden bg-case text-case-ink">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-case-line">
            <span className="font-mono text-xs text-case-muted truncate">{title}</span>
        </div>
        <pre className="whitespace-pre-wrap break-words px-4 py-4 font-mono text-[13px] leading-relaxed md:px-5 md:text-sm">
            {lines.map((line, i) => (
                <div key={i} className={`pl-[4ch] -indent-[4ch] ${TONE_CLASSES[line.tone] || TONE_CLASSES.plain}`}>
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
