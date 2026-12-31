import { Play } from 'lucide-react';
import { videoAsset } from '../../lib/videoAsset';

/** A video's thumbnail. Press it to play the video. `small` is for lists. */
const VideoPoster = ({ video, onPlay, small = false, className = '' }) => (
    <button type="button" onClick={onPlay} aria-haspopup={small ? 'dialog' : undefined} className={`group block w-full bg-case text-left text-case-ink ${className}`}>
        <span className="block aspect-video overflow-hidden">
            <img src={videoAsset(video.poster)} alt="" width="1280" height="720" loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </span>
        <span className="flex items-stretch">
            <span className={`grid shrink-0 place-items-center bg-[#ff2d8a] text-[#0a0733] ${small ? 'w-9' : 'w-14'}`}>
                <Play size={small ? 15 : 21} fill="currentColor" aria-hidden="true" />
            </span>
            <span className={`flex min-w-0 flex-1 items-center justify-between gap-3 transition-colors group-hover:bg-[#ff2d8a] group-hover:text-[#0a0733] ${small ? 'h-9 px-2.5 text-sm' : 'h-14 px-4'}`}>
                <span className={small ? 'truncate font-semibold' : 'title-item truncate'}>
                    <span className="sr-only">Play </span>
                    {small ? 'Watch' : video.title}
                    {small && <span className="sr-only"> {video.title}</span>}
                </span>
                {video.length && <span className="shrink-0 tnum">{video.length}</span>}
            </span>
        </span>
    </button>
);

export default VideoPoster;
