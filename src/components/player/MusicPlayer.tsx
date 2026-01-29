import React, { useRef, useState, useEffect } from 'react';
import { MediaPlayer, MediaProvider, Title } from '@vidstack/react';
import styles from './netEase.module.css';
import '@vidstack/react/player/styles/default/theme.css';

// 增加 poster 属性（Vidstack 原生）
export interface MusicPlayerProps {
    src: string;
    title: string;
    poster?: string; // 封面图路径（Vidstack 原生 artwork/poster 属性）
}

const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const MusicPlayer: React.FC<MusicPlayerProps> = ({ src, title, poster }) => {
    const [paused, setPaused] = useState(true);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [muted, setMuted] = useState(false);
    const [isSpinning, setIsSpinning] = useState(false);

    const playerRef = useRef<MediaPlayer>(null);

    useEffect(() => {
        const player = playerRef.current;
        if (!player) return;

        const handlePlay = () => {
            setPaused(false);
            setIsSpinning(true);
        };
        const handlePause = () => {
            setPaused(true);
            setIsSpinning(false);
        };
        const handleTimeUpdate = () => setCurrentTime(player.currentTime);
        const handleDurationChange = () => setDuration(player.duration);
        const handleVolumeChange = () => {
            setVolume(player.volume);
            setMuted(player.muted);
        };

        player.addEventListener('play', handlePlay);
        player.addEventListener('pause', handlePause);
        player.addEventListener('timeupdate', handleTimeUpdate);
        player.addEventListener('durationchange', handleDurationChange);
        player.addEventListener('volumechange', handleVolumeChange);

        return () => {
            player.removeEventListener('play', handlePlay);
            player.removeEventListener('pause', handlePause);
            player.removeEventListener('timeupdate', handleTimeUpdate);
            player.removeEventListener('durationchange', handleDurationChange);
            player.removeEventListener('volumechange', handleVolumeChange);
        };
    }, []);

    const togglePlayPause = () => {
        const player = playerRef.current;
        if (!player) return;
        paused ? player.play() : player.pause();
    };

    const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const player = playerRef.current;
        if (!player || !duration) return;
        player.currentTime = parseFloat(e.target.value) * duration;
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const player = playerRef.current;
        if (!player) return;
        const val = parseFloat(e.target.value);
        player.volume = val;
        player.muted = val === 0;
    };

    const toggleMute = () => {
        const player = playerRef.current;
        if (!player) return;
        player.muted = !player.muted;
    };

    return (
        <div className={styles.player}>
            {/* ========== Vidstack 原生属性：title + src + poster ========== */}
            <MediaPlayer
                ref={playerRef}
                title={title}       // 歌曲标题（原生属性）
                src={src}           // 音频源（原生属性）
                poster={poster}     // 封面图（Vidstack 原生 poster 属性，替代artwork）
                className={styles.vidstackPlayer}
                controls={false}
            >
                <MediaProvider />
                <Title />
            </MediaPlayer>

            {/* 封面图片：用 Vidstack 传入的 poster 属性 */}
            <div className={styles.coverWrapper}>
                <img
                    src={poster || "https://via.placeholder.com/160/121212/ffffff?text=Cover"}
                    alt={title}
                    className={`${styles.coverImg} ${isSpinning ? styles.spinning : ''}`}
                />
            </div>

            {/* 歌曲信息 */}
            <div className={styles.trackInfo}>
                <h3 className={styles.trackTitle}>{title}</h3>
                <p className={styles.trackArtist}>未知歌手</p>
            </div>

            <div className={styles.playControl}>
                <button className={styles.playBtn} onClick={togglePlayPause}>
                    {paused ? '▶' : '❚❚'}
                </button>
            </div>

            <input
                type="range"
                min="0"
                max="1"
                step="0.001"
                value={duration ? currentTime / duration : 0}
                onChange={handleProgressChange}
                className={styles.progressBar}
            />

            <div className={styles.timeDisplay}>
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
            </div>

            <div className={styles.volumeControl}>
                <button className={styles.volumeBtn} onClick={toggleMute}>
                    {muted || volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}
                </button>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={handleVolumeChange}
                    className={styles.volumeSlider}
                />
            </div>
        </div>
    );
};

export default MusicPlayer;