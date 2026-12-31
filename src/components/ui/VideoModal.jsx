import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { embedUrl } from '../../lib/embedUrl';
import VideoPlayer from './VideoPlayer';

/**
 * A video over the page, or anything else Google can embed. A native dialog, so
 * the page behind it is out of reach, Escape closes it, and the keyboard goes
 * back to whatever opened it.
 */
const VideoModal = ({ video, onClose }) => {
    const dialog = useRef(null);
    useEffect(() => {
        const el = dialog.current;
        el.showModal();
        document.documentElement.style.overflow = 'hidden';
        return () => {
            document.documentElement.style.overflow = '';
            el.close();
        };
    }, []);
    return (
        <dialog
            ref={dialog}
            aria-label={video.title}
            onClose={onClose}
            onClick={(e) => e.target === dialog.current && onClose()}
            className="m-auto w-[min(64rem,calc(100vw-2rem),calc((100svh-8rem)*1.7778))] max-w-none bg-case p-0 text-case-ink backdrop:bg-[#05031f]/85"
        >
            <div className="flex items-center justify-between gap-4 py-2 pl-4 pr-2">
                <p className="title-item truncate">{video.title}</p>
                <button type="button" onClick={onClose} aria-label="Close" className="grid h-11 w-11 shrink-0 place-items-center hover:bg-[#ff2d8a] hover:text-[#0a0733]">
                    <X size={22} aria-hidden="true" />
                </button>
            </div>
            <div className="relative aspect-video">
                {video.file ? <VideoPlayer video={video} /> : <iframe className="absolute inset-0 h-full w-full bg-black" src={embedUrl(video.link)} title={video.title} allow="fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
            </div>
        </dialog>
    );
};

export default VideoModal;
