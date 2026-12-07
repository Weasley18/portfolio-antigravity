/**
 * The base card surface: hairline border, no shadow. Interactive cards get a
 * border shift on hover, nothing that moves.
 */
const NotebookCard = ({ children, className = "", interactive = false, as: Component = "div", ...rest }) => (
    <Component
        className={`group relative rounded-lg border border-border bg-card ${
            interactive ? "transition-colors duration-150 [@media(hover:hover)]:hover:border-link/60" : ""
        } ${className}`}
        {...rest}
    >
        {children}
    </Component>
);

export default NotebookCard;
