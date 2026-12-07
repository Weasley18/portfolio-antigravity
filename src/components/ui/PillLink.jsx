import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { buttonClass } from "../../lib/buttonClass";

/**
 * A button-shaped link. Renders a react-router <Link> for internal paths, or a
 * plain <a> for external URLs (http/https/mailto/tel).
 */
const PillLink = ({ to, href, children, variant = "solid", size = "md", icon = true, className = "", ...rest }) => {
    const classes = `${buttonClass(variant, size)} ${className}`;
    const content = (
        <>
            {children}
            {icon && <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5" />}
        </>
    );

    if (href) {
        const isExternal = /^https?:\/\//.test(href);
        return (
            <a href={href} target={isExternal ? "_blank" : undefined} rel={isExternal ? "noopener noreferrer" : undefined} className={classes} {...rest}>
                {content}
            </a>
        );
    }

    return (
        <Link to={to} className={classes} {...rest}>
            {content}
        </Link>
    );
};

export default PillLink;
