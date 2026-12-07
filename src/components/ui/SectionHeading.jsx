/**
 * Section head (S4 stacked eyebrow): a small mono label directly above the
 * title, same column. `aside` sits right-aligned on wide screens.
 */
const SectionHeading = ({ index, kicker, title, aside, as: Tag = "h2", className = "" }) => (
    <div className={`mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between ${className}`}>
        <div>
            {(index || kicker) && (
                <p className="mb-2 font-mono text-xs text-muted">
                    {index && <span className="text-accent">{index}</span>}
                    {index && kicker && <span aria-hidden="true"> / </span>}
                    {kicker}
                </p>
            )}
            <Tag className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{title}</Tag>
        </div>
        {aside && <div className="text-sm text-muted md:max-w-sm md:text-right">{aside}</div>}
    </div>
);

export default SectionHeading;
