const TONE_CLASSES = {
    warm: "border-transparent bg-tint text-link",
    cool: "border-border bg-transparent text-muted",
    ink: "border-border bg-transparent text-muted",
};

/**
 * A small tag for tech/category labels.
 */
const StickerTag = ({ children, tone = "ink", className = "" }) => (
    <span
        className={`inline-flex items-center whitespace-nowrap rounded border px-2 py-0.5 font-mono text-xs ${TONE_CLASSES[tone] || TONE_CLASSES.ink} ${className}`}
    >
        {children}
    </span>
);

export default StickerTag;
