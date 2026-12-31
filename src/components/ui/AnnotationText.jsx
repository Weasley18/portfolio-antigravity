/** A one-line takeaway. */
const AnnotationText = ({ children, className = "" }) => (
    <p className={`max-w-[28em] title-item !text-[1.4rem] ${className}`}>{children}</p>
);

export default AnnotationText;
