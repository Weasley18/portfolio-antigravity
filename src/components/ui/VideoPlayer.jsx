import { useEffect, useRef, useState } from 'react';
import { embedUrl } from '../../lib/embedUrl';
import { videoAsset } from '../../lib/videoAsset';

/** The video itself: our own file if there is one, or else Google's player. */
const VideoPlayer = ({ video }) => {
    const [broken, setBroken] = useState(false);
    const el = useRef(null);
    // The button that started it is gone, so the keyboard carries on from here
    useEffect(() => el.current?.focus({ preventScroll: true }), []);
    const fill = 'absolute inset-0 h-full w-full bg-black';
    if (LOCAL_VIDEOS.includes(video.file) && !broken)
        return <video ref={el} className={fill} src={videoAsset(video.file)} poster={videoAsset(video.poster)} aria-label={video.title} controls autoPlay playsInline onError={() => setBroken(true)} />;
    return (
        <iframe
            ref={el}
            className={fill}
            src={embedUrl(video.link)}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
        />
    );
};

export default VideoPlayer;
