import MetricSticker from "../illustrations/MetricSticker";

const ResultsGrid = ({ results = [], compact = false }) => (
    <div className={`grid ${compact ? "gap-2 sm:grid-cols-3 sm:gap-3" : "gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8"}`}>
        {results.map((result, index) => (
            <MetricSticker key={index} value={result.value} label={result.label} compact={compact} />
        ))}
    </div>
);

export default ResultsGrid;
