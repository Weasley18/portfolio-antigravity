import AnimatedValue from "../ui/AnimatedValue";

/**
 * A stat tile: the number rolls up once when it scrolls into view.
 * `compact` is the smaller version used in a case study's overview.
 */
const MetricSticker = ({ value, label, compact = false }) => (
    <div className={`bg-card ${compact ? "flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3.5 sm:block sm:p-5" : "p-6"}`}>
        <p className={`font-display font-bold tracking-[-0.03em] text-ink ${compact ? "min-w-[5.5rem] text-xl sm:mb-2 md:text-3xl" : "mb-2 text-2xl md:text-3xl"}`}>
            <AnimatedValue value={value} />
        </p>
        <p className={`leading-snug text-muted ${compact ? "min-w-[11rem] flex-1 text-[15px]" : "text-sm"}`}>{label}</p>
    </div>
);

export default MetricSticker;
