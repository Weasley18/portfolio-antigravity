import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

const CaseStudyNav = ({ prev, next }) => (
    <nav aria-label="More case studies" className="mt-4 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
        {prev ? (
            <Link to={`/work/${prev.slug}`} className="group rounded-lg border border-border p-5 transition-colors hover:border-link/60">
                <span className="mb-1 flex items-center gap-1.5 font-mono text-xs text-muted">
                    <ArrowLeft size={14} aria-hidden="true" /> Previous
                </span>
                <span className="font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-link">{prev.title}</span>
            </Link>
        ) : (
            <span />
        )}
        {next ? (
            <Link to={`/work/${next.slug}`} className="group rounded-lg border border-border p-5 text-right transition-colors hover:border-link/60">
                <span className="mb-1 flex items-center justify-end gap-1.5 font-mono text-xs text-muted">
                    Next <ArrowRight size={14} aria-hidden="true" />
                </span>
                <span className="font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-link">{next.title}</span>
            </Link>
        ) : (
            <span />
        )}
    </nav>
);

export default CaseStudyNav;
