import { useState } from 'react';
import { Play, Film } from 'lucide-react';
import { embedUrl } from '../../lib/embedUrl';

// A project's demo video, played on the page.
//
// To host a video on the site itself, drop the file into public/videos/ with
// the name in `video.file` (for example public/videos/hirelens.mp4). The build
// notices it (LOCAL_VIDEOS in vite.config.js) and plays it with the browser's
// own player. Until then, the Google Drive or YouTube link in `video.embed`
// plays inline via the provider's player, with no redirect off the site.

const base = import.meta.env.BASE_URL;
const asset = (name) => (name ? `${base}videos/${name}` : null);

export default function ProjectVideo({ video, title }) {
    const [broken, setBroken] = useState(false);
    const [playing, setPlaying] = useState(false);
    const fileUrl = video && LOCAL_VIDEOS.includes(video.file) && !broken ? asset(video.file) : null;
    const embed = embedUrl(video?.embed);
    if (!fileUrl && !embed) return null;
    const source = fileUrl ? 'site' : 'embed';
    const label = video.title || `${title} demo`;

    return (
        <div className="panel overflow-hidden">
            <div className="relative aspect-video w-full bg-[#0e1317]">
                {playing && source === 'site' && (
                    <video
                        className="absolute inset-0 h-full w-full bg-black"
                        src={fileUrl}
                        poster={asset(video.poster) || undefined}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        onError={() => setBroken(true)}
                    />
                )}
                {playing && source === 'embed' && (
                    <iframe
                        className="absolute inset-0 h-full w-full"
                        src={embed}
                        title={label}
                        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                    />
                )}
                {!playing && (
                    <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        className="group halftone-accent absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center text-white"
                    >
                        <span className="relative flex h-14 w-14 md:h-16 md:w-16 items-center justify-center">
                            <span className="relative flex h-full w-full items-center justify-center rounded-full bg-[#3178b9] text-white transition-colors duration-150 group-hover:bg-[#2b6aa4]">
                                <Play size={26} className="translate-x-0.5" fill="currentColor" aria-hidden="true" />
                            </span>
                        </span>
                        <span className="font-display text-lg md:text-xl font-semibold tracking-tight">
                            <span className="sr-only">Play </span>
                            {label}
                        </span>
                        <span className="inline-flex items-center gap-2 font-mono text-xs text-white/70">
                            <Film size={13} aria-hidden="true" /> Plays right here
                        </span>
                    </button>
                )}
            </div>
        </div>
    );
}
