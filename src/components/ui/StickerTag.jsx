/** A small label for a technology or category. Takes the colour of what it sits on. */
const StickerTag = ({ children, className = '' }) => (
    <span className={`inline-flex items-center whitespace-nowrap rounded-md border rule px-2 py-0.5 text-sm font-semibold ${className}`}>{children}</span>
);

export default StickerTag;
