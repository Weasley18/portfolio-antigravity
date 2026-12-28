/** Section head: a large title, with an optional aside on the right. */
const SectionHeading = ({ title, aside, as: Tag = 'h2', className = '' }) => (
    <div className={`mb-7 flex flex-col gap-3 md:mb-9 md:flex-row md:items-end md:justify-between md:gap-10 ${className}`}>
        <Tag className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.025em] md:text-5xl">{title}</Tag>
        {aside && <div className="text-base leading-snug text-muted md:max-w-sm md:pb-1 md:text-right">{aside}</div>}
    </div>
);

export default SectionHeading;
