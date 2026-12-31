import { ArrowUpRight } from 'lucide-react';
import VideoPlayer from './VideoPlayer';
import VideoPoster from './VideoPoster';

/** A project's video on its own page. It plays where its thumbnail was. */
const ProjectVideo = ({ video, playing, onPlay }) => {
    if (!playing) return <VideoPoster video={video} onPlay={onPlay} />;
    return (
        <div className="bg-case text-case-ink">
            <div className="relative aspect-video">
                <VideoPlayer video={video} />
            </div>
            <div className="flex h-14 items-center justify-between gap-4 px-4">
                <p className="title-item truncate">{video.title}</p>
                <a href={video.link} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 underline underline-offset-4 hover:text-[#ff94c8]">
                    New tab <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            </div>
        </div>
    );
};

export default ProjectVideo;
