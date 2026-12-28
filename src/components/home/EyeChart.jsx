import { Link } from 'react-router-dom';

// The line sizes shrink like the chart on an optician's wall. The words are a
// sentence, so it still reads as one.
const LINES = [
    ['Do I fit', 'text-[4.2rem] sm:text-8xl lg:text-[8.5rem]'],
    ['your role?', 'text-[3.1rem] sm:text-7xl lg:text-8xl'],
    ['Paste a job description,', 'text-2xl sm:text-4xl lg:text-5xl'],
    ['get the evidence for each requirement,', 'text-[1.15rem] sm:text-2xl lg:text-3xl'],
    ['or a plain no. It includes a job I am clearly wrong for, so you can see it say so.', 'text-base sm:text-lg lg:text-xl'],
];

/** The fit check, as an eye test. */
const EyeChart = () => (
    <Link to="/fit" className="press press-lg flex h-full flex-col items-center justify-center gap-y-3 px-5 py-10 text-center md:px-10 md:py-14">
        {LINES.map(([text, size], i) => (
            <span key={text} className={`${size} max-w-[34em] font-display font-extrabold ${i < 2 ? 'leading-[0.95] tracking-[-0.03em]' : 'leading-tight tracking-[-0.01em]'}`}>
                {text}{' '}
            </span>
        ))}
    </Link>
);

export default EyeChart;
