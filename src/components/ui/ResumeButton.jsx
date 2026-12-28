import { FileDown } from "lucide-react";
import { personalInfo } from "../../data/personalInfo";
import { buttonClass } from "../../lib/buttonClass";

const ResumeButton = ({ variant = "outline", size = "md", className = "" }) => (
    <a href={personalInfo.resumeUrl} download target="_blank" rel="noreferrer" className={`${buttonClass(variant, size)} ${className}`}>
        <FileDown size={size === "sm" ? 15 : 17} aria-hidden="true" />
        Résumé
    </a>
);

export default ResumeButton;
