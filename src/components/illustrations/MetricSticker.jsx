import AnimatedValue from "../ui/AnimatedValue";

/**
 * A stat tile: the number rolls up once when it scrolls into view.
 * `compact` is the smaller version used in a case study's overview.
 */
const MetricSticker = ({ value, label, compact = false }) => (
    <div className={`rounded-xl bg-card ${compact ? "p-4" : "p-6"}`}>
        <p className={`font-display font-bold tracking-[-0.05em] text-ink ${compact ? "mb-2 text-lg md:text-2xl" : "mb-2 text-2xl md:text-3xl"}`}>
            <AnimatedValue value={value} />
        </p>
        <p className={`leading-snug text-muted ${compact ? "text-xs md:text-sm" : "text-sm"}`}>{label}</p>
    </div>
);

export default MetricSticker;
