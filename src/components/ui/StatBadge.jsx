import AnimatedValue from './AnimatedValue';

const StatBadge = ({ value, label, className = "" }) => (
    <div className={`flex flex-col ${className}`}>
        <AnimatedValue value={value} className="font-display text-4xl font-extrabold leading-none tracking-[-0.025em] text-ink md:text-4xl" />
        <span className="mt-1.5 text-sm text-muted">{label}</span>
    </div>
);

export default StatBadge;
