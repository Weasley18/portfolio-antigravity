import AnimatedValue from "../ui/AnimatedValue";

/**
 * A stat tile: the number rolls up once when it scrolls into view.
 * `compact` is the smaller version used in a case study's overview.
 */
const MetricSticker = ({ value, label, compact = false }) => (
    <div className={`rounded-lg border border-border bg-card ${compact ? "p-4" : "p-6"}`}>
        <p className={`font-display font-semibold tracking-tight text-ink ${compact ? "mb-1.5 text-2xl md:text-3xl" : "mb-2 text-3xl md:text-4xl"}`}>
            <AnimatedValue value={value} />
        </p>
        <p className={`leading-snug text-muted ${compact ? "text-xs md:text-sm" : "text-sm"}`}>{label}</p>
    </div>
);

export default MetricSticker;
