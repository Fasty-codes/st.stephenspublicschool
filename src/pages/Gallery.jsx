// import React, { useState, useEffect, useRef, useCallback } from 'react';
import React, { useState, useEffect, useCallback } from 'react';
import './Gallery.css';
// import { FaArrowRight, FaArrowLeft, FaPlay, FaTimes, FaExpand } from 'react-icons/fa';
import { FaArrowRight, FaArrowLeft, FaTimes, FaExpand } from 'react-icons/fa';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header/Header';

// import video1 from '../assets/videos/video.mp4';
// import video2 from '../assets/videos/video13.mp4';
// import video3 from '../assets/videos/video1.mp4';
// import video4 from '../assets/videos/video2.mp4';
// import video5 from '../assets/videos/video3.mp4';
// import video6 from '../assets/videos/video4.mp4';
// import video7 from '../assets/videos/video5.mp4';
// import video8 from '../assets/videos/video6.mp4';
// import video9 from '../assets/videos/video7.mp4';
// import video10 from '../assets/videos/video8.mp4';
// import video11 from '../assets/videos/video9.mp4';
// import video12 from '../assets/videos/video10.mp4';
// import video13 from '../assets/videos/video11.mp4';
// import video14 from '../assets/videos/video12.mp4';
// import video15 from '../assets/videos/video14.mp4';
// import video16 from '../assets/videos/video15.mp4';
// import video17 from '../assets/videos/video16.mp4';
// import video18 from '../assets/videos/video17.mp4';
// import video19 from '../assets/videos/video18.mp4';
// import video20 from '../assets/videos/video19.mp4';
// import video21 from '../assets/videos/video20.mp4';
// import video22 from '../assets/videos/video21.mp4';
// import video23 from '../assets/videos/video22.mp4';
// import video24 from '../assets/videos/video23.mp4';
// import video25 from '../assets/videos/video24.mp4';
// import video26 from '../assets/videos/video25.mp4';
// import video27 from '../assets/videos/video26.mp4';
// import video28 from '../assets/videos/video27.mp4';
// import video29 from '../assets/videos/video28.mp4';
// import video30 from '../assets/videos/video29.mp4';
// import video31 from '../assets/videos/video30.mp4';
// import video32 from '../assets/videos/video31.mp4';
// import video33 from '../assets/videos/video32.mp4';
// import video34 from '../assets/videos/video33.mp4';
// import video35 from '../assets/videos/video34.mp4';
// import video36 from '../assets/videos/video35.mp4';
// import video37 from '../assets/videos/video36.mp4';
// import video38 from '../assets/videos/video37.mp4';
// import video39 from '../assets/videos/video38.mp4';
// import video40 from '../assets/videos/video39.mp4';
// import video41 from '../assets/videos/video40.mp4';
// import video42 from '../assets/videos/video41.mp4';
// import video43 from '../assets/videos/video42.mp4';
// import video44 from '../assets/videos/video43.mp4';
// import video45 from '../assets/videos/video44.mp4';
// import video46 from '../assets/videos/video45.mp4';
// import video47 from '../assets/videos/video46.mp4';
// import video48 from '../assets/videos/video48.mp4';
import photo1 from '../assets/images/photo1.jpeg';
import photo2 from '../assets/images/photo2.jpeg';
import photo3 from '../assets/images/photo3.jpeg';
import photo4 from '../assets/images/photo4.jpeg';
import photo5 from '../assets/images/photo5.jpeg';
import photo6 from '../assets/images/photo6.jpeg';
import photo7 from '../assets/images/photo7.jpeg';
import photo8 from '../assets/images/photo8.jpeg';
import photo9 from '../assets/images/photo9.jpeg';
import photo10 from '../assets/images/photo10.jpeg';
import photo11 from '../assets/images/photo11.jpeg';
import photo12 from '../assets/images/photo12.jpeg';
import photo13 from '../assets/images/photo13.jpeg';
import photo14 from '../assets/images/photo14.jpeg';
import photo15 from '../assets/images/photo15.jpeg';
import photo16 from '../assets/images/photo16.jpeg';
import photo17 from '../assets/images/photo17.jpeg';
import photo18 from '../assets/images/photo18.jpeg';
import photo19 from '../assets/images/photo19.jpeg';
import photo20 from '../assets/images/photo20.jpeg';
import photo21 from '../assets/images/photo21.jpeg';
import photo22 from '../assets/images/photo22.jpeg';
import photo23 from '../assets/images/photo23.jpeg';
import photo24 from '../assets/images/photo24.jpeg';
import photo25 from '../assets/images/photo25.jpeg';
import photo26 from '../assets/images/photo26.jpeg';
import photo27 from '../assets/images/photo27.jpeg';
import photo28 from '../assets/images/photo28.jpeg';
import photo29 from '../assets/images/photo29.jpeg';
import photo30 from '../assets/images/photo30.jpeg';
import photo31 from '../assets/images/photo31.jpeg';
import photo32 from '../assets/images/photo32.jpeg';
import photo33 from '../assets/images/photo33.jpeg';
import photo34 from '../assets/images/photo34.jpeg';
import photo35 from '../assets/images/photo35.jpeg';
import photo36 from '../assets/images/photo36.jpeg';
import photo37 from '../assets/images/photo37.jpeg';
import photo38 from '../assets/images/photo38.jpeg';
import photo39 from '../assets/images/photo39.jpeg';
import photo40 from '../assets/images/photo40.jpeg';
import photo41 from '../assets/images/photo41.jpeg';
import photo42 from '../assets/images/photo42.jpeg';
import photo43 from '../assets/images/photo43.jpeg';
import photo44 from '../assets/images/photo44.jpeg';
import photo45 from '../assets/images/photo45.jpeg';
import photo46 from '../assets/images/photo46.jpeg';
import photo47 from '../assets/images/photo47.jpeg';
import photo48 from '../assets/images/photo48.jpeg';
import photo49 from '../assets/images/photo49.jpeg';
import photo50 from '../assets/images/photo50.jpeg';
import photo51 from '../assets/images/photo51.jpeg';
import photo52 from '../assets/images/photo52.jpeg';
import photo53 from '../assets/images/photo53.jpeg';
import photo54 from '../assets/images/photo54.jpeg';
import photo55 from '../assets/images/photo55.jpeg';
import photo56 from '../assets/images/photo56.jpeg';
import photo57 from '../assets/images/photo57.jpeg';
import photo58 from '../assets/images/photo58.jpeg';
import photo59 from '../assets/images/photo59.jpeg';
import photo61 from '../assets/images/photo61.jpeg';
import photo62 from '../assets/images/photo62.jpeg';
import photo63 from '../assets/images/photo63.jpeg';
import photo64 from '../assets/images/photo64.jpeg';
import photo65 from '../assets/images/photo65.jpeg';
import photo66 from '../assets/images/photo66.jpeg';
import photo67 from '../assets/images/photo67.jpeg';
import photo68 from '../assets/images/photo68.jpeg';
import photo69 from '../assets/images/photo69.jpeg';
import photo70 from '../assets/images/photo70.jpeg';
import photo71 from '../assets/images/photo71.jpeg';
import photo72 from '../assets/images/photo72.jpeg';
import photo73 from '../assets/images/photo73.jpeg';
import photo74 from '../assets/images/photo74.jpeg';
import photo75 from '../assets/images/photo75.jpeg';
import photo76 from '../assets/images/photo76.jpeg';
import photo77 from '../assets/images/photo77.jpeg';
import photo78 from '../assets/images/photo78.jpeg';
import photo79 from '../assets/images/photo79.jpeg';
import photo80 from '../assets/images/photo80.jpeg';
import photo81 from '../assets/images/photo81.jpeg';
import photo82 from '../assets/images/photo82.jpeg';
import photo83 from '../assets/images/photo83.jpeg';
import photo84 from '../assets/images/photo84.jpeg';
import photo85 from '../assets/images/photo85.jpeg';
import photo86 from '../assets/images/photo86.jpeg';
import photo87 from '../assets/images/photo87.jpeg';
import photo88 from '../assets/images/photo88.jpeg';
import photo89 from '../assets/images/photo89.jpeg';
import photo90 from '../assets/images/photo90.jpeg';
import photo91 from '../assets/images/photo91.jpeg';
import photo92 from '../assets/images/photo92.jpeg';
import photo93 from '../assets/images/photo93.jpeg';
import photo94 from '../assets/images/photo94.jpeg';
import photo95 from '../assets/images/photo95.jpeg';
import photo96 from '../assets/images/photo96.jpeg';


/* ── Inline Video Player (click-to-play, no autoplay) ── */
// const InlineVideoPlayer = ({ src, poster, title }) => {
//     const videoRef = useRef(null);
//     const [playing, setPlaying] = useState(false);
//     const [progress, setProgress] = useState(0);
//     const [duration, setDuration] = useState(0);
//     const [currentTime, setCurrentTime] = useState(0);
//     const [volume, setVolume] = useState(0.8);
//     const [muted, setMuted] = useState(false);
//     const [showControls, setShowControls] = useState(true);
//     const [isFullscreen, setIsFullscreen] = useState(false);
//     const containerRef = useRef(null);
//     const hideTimer = useRef(null);

//     const fmt = useCallback((t) => {
//         const m = Math.floor(t / 60);
//         const s = Math.floor(t % 60);
//         return `${m}:${s < 10 ? '0' : ''}${s}`;
//     }, []);

//     const startHideTimer = useCallback(() => {
//         clearTimeout(hideTimer.current);
//         hideTimer.current = setTimeout(() => {
//             setShowControls(false);
//         }, 2500);
//     }, []);

//     const handleMouseMove = useCallback(() => {
//         setShowControls(true);
//         startHideTimer();
//     }, [startHideTimer]);

//     const togglePlay = useCallback(() => {
//         if (!videoRef.current) return;
//         if (playing) {
//             videoRef.current.pause();
//         } else {
//             videoRef.current.play();
//         }
//     }, [playing]);

//     const handleTimeUpdate = useCallback(() => {
//         if (!videoRef.current) return;
//         const c = videoRef.current.currentTime;
//         const d = videoRef.current.duration || 0;
//         setCurrentTime(c);
//         setProgress(d ? (c / d) * 100 : 0);
//     }, []);

//     const handleSeek = useCallback((e) => {
//         if (!videoRef.current) return;
//         const bar = e.currentTarget;
//         const ratio = (e.clientX - bar.getBoundingClientRect().left) / bar.offsetWidth;
//         videoRef.current.currentTime = ratio * videoRef.current.duration;
//     }, []);

//     const handleVolumeChange = useCallback((e) => {
//         const v = parseFloat(e.target.value);
//         setVolume(v);
//         if (videoRef.current) videoRef.current.volume = v;
//         setMuted(v === 0);
//     }, []);

//     const toggleMute = useCallback(() => {
//         if (!videoRef.current) return;
//         const next = !muted;
//         setMuted(next);
//         videoRef.current.muted = next;
//     }, [muted]);

//     const toggleFullscreen = useCallback(() => {
//         if (!document.fullscreenElement) {
//             containerRef.current?.requestFullscreen();
//         } else {
//             document.exitFullscreen();
//         }
//     }, []);

//     useEffect(() => {
//         const handler = () => setIsFullscreen(!!document.fullscreenElement);
//         document.addEventListener('fullscreenchange', handler);
//         return () => document.removeEventListener('fullscreenchange', handler);
//     }, []);

//     useEffect(() => {
//         if (playing) {
//             startHideTimer();
//         } else {
//             clearTimeout(hideTimer.current);
//             setShowControls(true);
//         }
//         return () => clearTimeout(hideTimer.current);
//     }, [playing, startHideTimer]);

//     return (
//         <div
//             ref={containerRef}
//             className={`ivp-wrap ${isFullscreen ? 'ivp-fullscreen' : ''}`}
//             onMouseMove={handleMouseMove}
//             onMouseEnter={() => setShowControls(true)}
//             onMouseLeave={() => playing && setShowControls(false)}
//         >
//             {/* Big play overlay before first play */}
//             {!playing && (
//                 <button className="ivp-big-play" onClick={togglePlay} aria-label="Play video">
//                     <span className="ivp-play-icon"><FaPlay /></span>
//                     {title && <span className="ivp-play-label">{title}</span>}
//                 </button>
//             )}

//             <video
//                 ref={videoRef}
//                 className="ivp-video"
//                 src={src}
//                 poster={poster}
//                 onTimeUpdate={handleTimeUpdate}
//                 onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
//                 onPlay={() => setPlaying(true)}
//                 onPause={() => setPlaying(false)}
//                 onEnded={() => setPlaying(false)}
//                 onClick={togglePlay}
//                 playsInline
//             />

//             {/* Controls bar */}
//             <div className={`ivp-controls ${showControls || !playing ? 'ivp-visible' : ''}`}>
//                 {/* Progress */}
//                 <div className="ivp-progress" onClick={handleSeek}>
//                     <div className="ivp-progress-fill" style={{ width: `${progress}%` }} />
//                     <div className="ivp-progress-thumb" style={{ left: `${progress}%` }} />
//                 </div>

//                 <div className="ivp-bar">
//                     <div className="ivp-left">
//                         <button className="ivp-btn" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
//                             {playing
//                                 ? <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
//                                 : <FaPlay size={13} />}
//                         </button>

//                         <button className="ivp-btn" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
//                             {muted
//                                 ? <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" /><line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" strokeWidth="2" /></svg>
//                                 : <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" /></svg>}
//                         </button>

//                         <input
//                             className="ivp-volume"
//                             type="range" min="0" max="1" step="0.02"
//                             value={muted ? 0 : volume}
//                             onChange={handleVolumeChange}
//                             aria-label="Volume"
//                         />

//                         <span className="ivp-time">{fmt(currentTime)} / {fmt(duration)}</span>
//                     </div>

//                     <div className="ivp-right">
//                         <button className="ivp-btn" onClick={toggleFullscreen} aria-label="Fullscreen">
//                             <FaExpand size={13} />
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

/* ── Main Gallery Component ── */
const Gallery = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLightbox, setIsLightbox] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [filter, setFilter] = useState('all');

    const mediaItems = [
        { type: 'image', src: photo1, alt: 'School Event 1', category: 'events' },
        { type: 'image', src: photo2, alt: 'School Event 2', category: 'campus' },
        { type: 'image', src: photo3, alt: 'School Event 3', category: 'campus' },
        { type: 'image', src: photo4, alt: 'School Event 4', category: 'events' },
        { type: 'image', src: photo5, alt: 'School Event 5', category: 'events' },
        { type: 'image', src: photo6, alt: 'School Event 6', category: 'students' },
        { type: 'image', src: photo7, alt: 'School Event 7', category: 'students' },
        { type: 'image', src: photo8, alt: 'School Event 8', category: 'events' },
        { type: 'image', src: photo9, alt: 'School Event 9', category: 'campus' },
        { type: 'image', src: photo10, alt: 'School Event 10', category: 'students' },
        { type: 'image', src: photo11, alt: 'School Event 11', category: 'events' },
        { type: 'image', src: photo12, alt: 'School Event 12', category: 'campus' },
        { type: 'image', src: photo13, alt: 'School Event 13', category: 'events' },
        { type: 'image', src: photo14, alt: 'School Event 14', category: 'students' },
        { type: 'image', src: photo15, alt: 'School Event 15', category: 'students' },
        { type: 'image', src: photo16, alt: 'School Event 16', category: 'events' },
        { type: 'image', src: photo17, alt: 'School Event 17', category: 'campus' },
        { type: 'image', src: photo18, alt: 'School Event 18', category: 'events' },
        { type: 'image', src: photo19, alt: 'School Event 19', category: 'students' },
        { type: 'image', src: photo20, alt: 'School Event 20', category: 'events' },
        { type: 'image', src: photo21, alt: 'School Event 21', category: 'campus' },
        { type: 'image', src: photo22, alt: 'School Event 22', category: 'events' },
        { type: 'image', src: photo23, alt: 'School Event 23', category: 'students' },
        { type: 'image', src: photo24, alt: 'School Event 24', category: 'events' },
        { type: 'image', src: photo25, alt: 'School Event 25', category: 'campus' },
        { type: 'image', src: photo26, alt: 'School Event 26', category: 'events' },
        { type: 'image', src: photo27, alt: 'School Event 27', category: 'students' },
        { type: 'image', src: photo28, alt: 'School Event 28', category: 'events' },
        { type: 'image', src: photo29, alt: 'School Event 29', category: 'campus' },
        { type: 'image', src: photo30, alt: 'School Event 30', category: 'events' },
        { type: 'image', src: photo31, alt: 'School Event 31', category: 'students' },
        { type: 'image', src: photo32, alt: 'School Event 32', category: 'events' },
        { type: 'image', src: photo33, alt: 'School Event 33', category: 'campus' },
        { type: 'image', src: photo34, alt: 'School Event 34', category: 'events' },
        { type: 'image', src: photo35, alt: 'School Event 35', category: 'campus' },
        { type: 'image', src: photo36, alt: 'School Event 36', category: 'students' },
        { type: 'image', src: photo37, alt: 'School Event 37', category: 'events' },
        { type: 'image', src: photo38, alt: 'School Event 38', category: 'campus' },
        { type: 'image', src: photo39, alt: 'School Event 39', category: 'events' },
        { type: 'image', src: photo40, alt: 'School Event 40', category: 'events' },
        { type: 'image', src: photo41, alt: 'School Event 41', category: 'campus' },
        { type: 'image', src: photo42, alt: 'School Event 42', category: 'students' },
        { type: 'image', src: photo43, alt: 'School Event 43', category: 'events' },
        { type: 'image', src: photo44, alt: 'School Event 44', category: 'campus' },
        { type: 'image', src: photo45, alt: 'School Event 45', category: 'events' },
        { type: 'image', src: photo46, alt: 'School Event 46', category: 'students' },
        { type: 'image', src: photo47, alt: 'School Event 47', category: 'events' },
        { type: 'image', src: photo48, alt: 'School Event 48', category: 'campus' },
        { type: 'image', src: photo49, alt: 'School Event 49', category: 'events' },
        { type: 'image', src: photo50, alt: 'School Event 50', category: 'campus' },
        { type: 'image', src: photo51, alt: 'School Event 51', category: 'students' },
        { type: 'image', src: photo52, alt: 'School Event 52', category: 'events' },
        { type: 'image', src: photo53, alt: 'School Event 53', category: 'campus' },
        { type: 'image', src: photo54, alt: 'School Event 54', category: 'events' },
        { type: 'image', src: photo55, alt: 'School Event 55', category: 'students' },
        { type: 'image', src: photo56, alt: 'School Event 56', category: 'events' },
        { type: 'image', src: photo57, alt: 'School Event 57', category: 'campus' },
        { type: 'image', src: photo58, alt: 'School Event 58', category: 'events' },
        { type: 'image', src: photo59, alt: 'School Event 59', category: 'students' },
        { type: 'image', src: photo61, alt: 'School Event 61', category: 'campus' },
        { type: 'image', src: photo62, alt: 'School Event 62', category: 'students' },
        { type: 'image', src: photo63, alt: 'School Event 63', category: 'events' },
        { type: 'image', src: photo64, alt: 'School Event 64', category: 'campus' },
        { type: 'image', src: photo65, alt: 'School Event 65', category: 'students' },
        { type: 'image', src: photo66, alt: 'School Event 66', category: 'events' },
        { type: 'image', src: photo67, alt: 'School Event 67', category: 'campus' },
        { type: 'image', src: photo68, alt: 'School Event 68', category: 'students' },
        { type: 'image', src: photo69, alt: 'School Event 69', category: 'events' },
        { type: 'image', src: photo70, alt: 'School Event 70', category: 'campus' },
        { type: 'image', src: photo71, alt: 'School Event 71', category: 'students' },
        { type: 'image', src: photo72, alt: 'School Event 72', category: 'events' },
        { type: 'image', src: photo73, alt: 'School Event 73', category: 'campus' },
        { type: 'image', src: photo74, alt: 'School Event 74', category: 'students' },
        { type: 'image', src: photo75, alt: 'School Event 75', category: 'events' },
        { type: 'image', src: photo76, alt: 'School Event 76', category: 'campus' },
        { type: 'image', src: photo77, alt: 'School Event 77', category: 'students' },
        { type: 'image', src: photo78, alt: 'School Event 78', category: 'events' },
        { type: 'image', src: photo79, alt: 'School Event 79', category: 'campus' },
        { type: 'image', src: photo80, alt: 'School Event 80', category: 'students' },
        { type: 'image', src: photo81, alt: 'School Event 81', category: 'events' },
        { type: 'image', src: photo82, alt: 'School Event 82', category: 'campus' },
        { type: 'image', src: photo83, alt: 'School Event 83', category: 'students' },
        { type: 'image', src: photo84, alt: 'School Event 84', category: 'events' },
        { type: 'image', src: photo85, alt: 'School Event 85', category: 'campus' },
        { type: 'image', src: photo86, alt: 'School Event 86', category: 'students' },
        { type: 'image', src: photo87, alt: 'School Event 87', category: 'events' },
        { type: 'image', src: photo88, alt: 'School Event 88', category: 'campus' },
        { type: 'image', src: photo89, alt: 'School Event 89', category: 'students' },
        { type: 'image', src: photo90, alt: 'School Event 90', category: 'events' },
        { type: 'image', src: photo91, alt: 'School Event 91', category: 'campus' },
        { type: 'image', src: photo92, alt: 'School Event 92', category: 'students' },
        { type: 'image', src: photo93, alt: 'School Event 93', category: 'events' },
        { type: 'image', src: photo94, alt: 'School Event 94', category: 'campus' },
        { type: 'image', src: photo95, alt: 'School Event 95', category: 'students' },
        { type: 'image', src: photo96, alt: 'School Event 96', category: 'events' },
    ];

    // const videos = [

    //     { src: video3, title: 'School Video 1' },
    //     { src: video4, title: 'School Video 2' },
    //     { src: video5, title: 'School Video 3' },
    //     { src: video6, title: 'School Video 4' },
    //     { src: video7, title: 'School Video 5' },
    //     { src: video8, title: 'School Video 6' },
    //     { src: video9, title: 'School Video 7' },
    //     { src: video10, title: 'School Video 8' },
    //     { src: video11, title: 'School Video 9' },
    //     { src: video12, title: 'School Video 10' },
    //     { src: video13, title: 'School Video 11' },
    //     { src: video14, title: 'School Video 12' },
    //     { src: video15, title: 'School Video 13' },
    //     { src: video16, title: 'School Video 14' },
    //     { src: video17, title: 'School Video 15' },
    //     { src: video16, title: 'School Video 14' },
    //     { src: video17, title: 'School Video 15' },
    //     { src: video18, title: 'School Video 16' },
    //     { src: video19, title: 'School Video 17' },
    //     { src: video20, title: 'School Video 18' },
    //     { src: video21, title: 'School Video 19' },
    //     { src: video22, title: 'School Video 20' },
    //     { src: video23, title: 'School Video 21' },
    //     { src: video24, title: 'School Video 22' },
    //     { src: video25, title: 'School Video 23' },
    //     { src: video26, title: 'School Video 24' },
    //     { src: video27, title: 'School Video 25' },
    //     { src: video28, title: 'School Video 26' },
    //     { src: video29, title: 'School Video 27' },
    //     { src: video30, title: 'School Video 28' },
    //     { src: video31, title: 'School Video 29' },
    //     { src: video32, title: 'School Video 30' },
    //     { src: video33, title: 'School Video 31' },
    //     { src: video34, title: 'School Video 32' },
    //     { src: video35, title: 'School Video 33' },
    //     { src: video36, title: 'School Video 34' },
    //     { src: video37, title: 'School Video 35' },
    //     { src: video38, title: 'School Video 36' },
    //     { src: video39, title: 'School Video 37' },
    //     { src: video40, title: 'School Video 38' },
    //     { src: video41, title: 'School Video 39' },
    //     { src: video42, title: 'School Video 40' },
    //     { src: video43, title: 'School Video 41' },
    //     { src: video44, title: 'School Video 42' },
    //     { src: video45, title: 'School Video 43' },
    //     { src: video46, title: 'School Video 44' },
    //     { src: video47, title: 'School Video 45' },
    //     { src: video48, title: 'School Video 46' },
    // ];

    const slides = [
        { image: photo3, eyebrow: 'Happy Children\'s Day', title: 'Children\'s Day Celebration', sub: 'Beaming with joy and excitement' },
        { image: photo2, eyebrow: 'Student Life', title: 'Independence Day Celebration', sub: 'Dancing, singing, and celebrating our nation\'s freedom' },
        { image: photo75, eyebrow: 'Cultural Celebrations', title: 'Kalotsav', sub: 'Celebrating creativity, talent & community' },
        { image: photo96, eyebrow: 'Seasonal Celebrations', title: 'Onam Celebration', sub: 'Celebrating the harvest festival with joy and enthusiasm' },
    ];

    const filters = [
        { key: 'all', label: 'All Photos' },
        { key: 'events', label: 'Events' },
        { key: 'campus', label: 'Campus' },
        { key: 'students', label: 'Students' },
    ];

    const filtered = filter === 'all' ? mediaItems : mediaItems.filter(m => m.category === filter);

    const navigate = useCallback((dir) => {
        setCurrentIndex(prev => {
            const len = filtered.length;
            return dir === 'prev' ? (prev - 1 + len) % len : (prev + 1) % len;
        });
    }, [filtered.length]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

    // Keyboard navigation for lightbox
    useEffect(() => {
        if (!isLightbox) return;
        const handler = (e) => {
            if (e.key === 'Escape') setIsLightbox(false);
            if (e.key === 'ArrowRight') navigate('next');
            if (e.key === 'ArrowLeft') navigate('prev');
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [isLightbox, navigate]);

    const openLightbox = useCallback((index) => {
        setCurrentIndex(index);
        setIsLightbox(true);
        document.body.style.overflow = 'hidden';
    }, []);

    const closeLightbox = useCallback(() => {
        setIsLightbox(false);
        document.body.style.overflow = '';
    }, []);

    return (
        <div className="gallery-page">
            <Header />

            {/* ── Hero Slideshow ── */}
            <section className="g-hero">
                <div className="g-slides">
                    {slides.map((s, i) => (
                        <div
                            key={i}
                            className={`g-slide ${i === currentSlide ? 'active' : ''}`}
                            style={{ backgroundImage: `url(${s.image})` }}
                        >
                            <div className="g-overlay" />
                            <div className="g-slide-content">
                                <span className="g-eyebrow">{s.eyebrow}</span>
                                <h1 className="g-slide-title">{s.title}</h1>
                                <p className="g-slide-sub">{s.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Dots */}
                <div className="g-dots">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            className={`g-dot ${i === currentSlide ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(i)}
                            aria-label={`Slide ${i + 1}`}
                        />
                    ))}
                </div>

                {/* Arrows */}
                <button className="g-nav g-nav--prev" onClick={() => setCurrentSlide(p => (p - 1 + slides.length) % slides.length)} aria-label="Previous">
                    <FaArrowLeft />
                </button>
                <button className="g-nav g-nav--next" onClick={() => setCurrentSlide(p => (p + 1) % slides.length)} aria-label="Next">
                    <FaArrowRight />
                </button>

                {/* Slide count */}
                <div className="g-slide-count">{currentSlide + 1} / {slides.length}</div>
            </section>

            {/* ── Videos Section ── */}
            {/* <section className="g-videos-section">
                <div className="g-container">
                    <div className="g-section-header">
                        <span className="g-eyebrow-dark">Captured on film</span>
                        <h2 className="g-section-title">School Videos</h2>
                    </div>

                    <div className="g-video-grid">
                        {videos.map((v, i) => (
                            <div key={i} className="g-video-card">
                                <InlineVideoPlayer src={v.src} poster={v.poster} title={v.title} />
                                <p className="g-video-label">{v.title}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* ── Photo Gallery ── */}
            <section className="g-photos-section">
                <div className="g-container">
                    <div className="g-section-header">
                        <span className="g-eyebrow-dark">Through the lens</span>
                        <h2 className="g-section-title">Photo Gallery</h2>
                    </div>

                    {/* Filter tabs */}
                    <div className="g-filters">
                        {filters.map(f => (
                            <button
                                key={f.key}
                                className={`g-filter-btn ${filter === f.key ? 'active' : ''}`}
                                onClick={() => setFilter(f.key)}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>

                    {/* Masonry-style grid */}
                    <div className="g-photo-grid">
                        {filtered.map((item, i) => (
                            <div
                                key={i}
                                className="g-photo-item"
                                onClick={() => openLightbox(i)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={e => e.key === 'Enter' && openLightbox(i)}
                            >
                                <img src={item.src} alt={item.alt} loading="lazy" />
                                <div className="g-photo-overlay">
                                    <FaExpand className="g-expand-icon" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Lightbox ── */}
            {isLightbox && (
                <div className="g-lightbox" onClick={closeLightbox}>
                    <button className="g-lb-close" onClick={closeLightbox} aria-label="Close">
                        <FaTimes />
                    </button>

                    <button
                        className="g-lb-nav g-lb-nav--prev"
                        onClick={e => { e.stopPropagation(); navigate('prev'); }}
                        aria-label="Previous image"
                    >
                        <FaArrowLeft />
                    </button>

                    <div className="g-lb-image-wrap" onClick={e => e.stopPropagation()}>
                        <img
                            src={filtered[currentIndex].src}
                            alt={filtered[currentIndex].alt}
                            className="g-lb-image"
                        />
                        <div className="g-lb-counter">{currentIndex + 1} / {filtered.length}</div>
                    </div>

                    <button
                        className="g-lb-nav g-lb-nav--next"
                        onClick={e => { e.stopPropagation(); navigate('next'); }}
                        aria-label="Next image"
                    >
                        <FaArrowRight />
                    </button>

                    {/* Thumbnail strip */}
                    <div className="g-lb-thumbs" onClick={e => e.stopPropagation()}>
                        {filtered.map((item, i) => (
                            <button
                                key={i}
                                className={`g-lb-thumb ${i === currentIndex ? 'active' : ''}`}
                                onClick={() => setCurrentIndex(i)}
                            >
                                <img src={item.src} alt={item.alt} />
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default Gallery;
