/**
 * A one-line takeaway, set as a quiet pull line with an accent rule.
 */
const AnnotationText = ({ children, className = "" }) => (
    <p className={`border-l-2 border-accent pl-4 font-display text-lg font-medium leading-snug ${className}`}>{children}</p>
);

export default AnnotationText;
