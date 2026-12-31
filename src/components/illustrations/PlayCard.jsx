import { ArrowUpRight } from 'lucide-react';
import { videoAsset } from '../../lib/videoAsset';

/** The hero of a project you can play: a moment from the game, and a way in. */
const PlayCard = ({ url }) => (
    <a href={url} target="_blank" rel="noopener noreferrer" className="group block bg-case text-case-ink">
        <img src={videoAsset('para-football-match.webp')} alt="A match on a Kolkata street. Ilish and Chingri are drawn 0–0 after 22 seconds." width="1280" height="720" className="aspect-video w-full object-cover" />
        <span className="flex h-14 items-center justify-between gap-4 pl-4 transition-colors group-hover:bg-[#ff2d8a] group-hover:text-[#0a0733]">
            <span className="title-item truncate">Play it in your browser</span>
            <span className="grid h-full w-14 shrink-0 place-items-center bg-[#ff2d8a] text-[#0a0733]">
                <ArrowUpRight size={22} aria-hidden="true" />
            </span>
        </span>
    </a>
);

export default PlayCard;
