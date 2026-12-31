// The project videos. Each has a thumbnail in public/videos/, taken from the
// video itself, so nothing loads from Google until somebody presses play.
//
// To host a video on the site too, put it next to its thumbnail under the name
// in `file` (for example public/videos/hirelens.mp4). The build notices it
// (LOCAL_VIDEOS in vite.config.js) and the site plays that instead.
const drive = (id) => `https://drive.google.com/file/d/${id}/view`;

export const videos = {
    hirelens: { title: 'HireLens explainer', length: '1:30', link: drive('19YL6FHMIappDOB2GMEY3tggJzdEmKPDa'), file: 'hirelens.mp4', poster: 'hirelens.webp' },
    vaani: { title: 'Vaani explainer', length: '2:00', link: drive('1nmJ2plJTPLJjicti6TSrqYxO0Zu9AcNy'), file: 'vaani.mp4', poster: 'vaani.webp' },
    'the-docket': { title: 'The Docket explainer', length: '1:23', link: drive('1CrcKWG2cJQpeAjIfLrR4RHSO-IVoCp_P'), file: 'the-docket.mp4', poster: 'the-docket.webp' },
    secpipe: { title: 'SecPipe explainer', length: '1:18', link: drive('1baAZuI9mX4MzyX2s98NGNXes0ZJLz-jo'), file: 'secpipe.mp4', poster: 'secpipe.webp' },
    'para-football': { title: 'The Para Derby', length: '0:41', link: drive('1-BquyWNJTeTR7irPc5sttwLCLjGqX9cy'), file: 'para-football.mp4', poster: 'para-football.webp' },
    dhenu: { title: 'DHENU prototype', link: 'https://www.youtube.com/watch?v=FxbRTp-LyAU', file: 'dhenu.mp4', poster: 'dhenu.webp' },
    redretail: { title: 'RedRetail demo', length: '2:09', link: 'https://www.youtube.com/watch?v=R30wI0NyVvI', file: 'redretail.mp4', poster: 'redretail.webp' },
};
