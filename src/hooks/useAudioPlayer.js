import { useState, useRef, useEffect } from 'react';

export const useAudioPlayer = (audioRef) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const progressRef = useRef(null);

    // Setup audio event listeners
    useEffect(() => {
        const audio = audioRef?.current;
        if (!audio) return;

        const handleTimeUpdate = () => {
            setCurrentTime(audio.currentTime);
        };

        const handleLoadedMetadata = () => {
            setDuration(audio.duration);
            setIsLoading(false);
        };

        const handleEnded = () => {
            setIsPlaying(false);
            setCurrentTime(0);
        };

        const handleWaiting = () => {
            setIsLoading(true);
        };

        const handlePlaying = () => {
            setIsLoading(false);
            setIsPlaying(true);
        };

        const handleError = (e) => {
            setError(e);
            setIsLoading(false);
            setIsPlaying(false);
        };

        audio.addEventListener('timeupdate', handleTimeUpdate);
        audio.addEventListener('loadedmetadata', handleLoadedMetadata);
        audio.addEventListener('ended', handleEnded);
        audio.addEventListener('waiting', handleWaiting);
        audio.addEventListener('playing', handlePlaying);
        audio.addEventListener('error', handleError);

        return () => {
            audio.removeEventListener('timeupdate', handleTimeUpdate);
            audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
            audio.removeEventListener('ended', handleEnded);
            audio.removeEventListener('waiting', handleWaiting);
            audio.removeEventListener('playing', handlePlaying);
            audio.removeEventListener('error', handleError);
        };
    }, [audioRef]);

    // Play audio
    const play = async (src) => {
        try {
            const audio = audioRef?.current;
            if (!audio) return;

            if (src && audio.src !== src) {
                audio.src = src;
            }

            setIsLoading(true);
            setError(null);
            await audio.play();
            setIsPlaying(true);
        } catch (err) {
            console.error('Error playing audio:', err);
            setError(err);
            setIsPlaying(false);
        }
    };

    // Pause audio
    const pause = () => {
        const audio = audioRef?.current;
        if (audio) {
            audio.pause();
            setIsPlaying(false);
        }
    };

    // Toggle play/pause
    const toggle = () => {
        if (isPlaying) {
            pause();
        } else {
            play();
        }
    };

    // Seek to specific time
    const seek = (time) => {
        const audio = audioRef?.current;
        if (audio) {
            audio.currentTime = time;
            setCurrentTime(time);
        }
    };

    // Set volume
    const changeVolume = (newVolume) => {
        const audio = audioRef?.current;
        if (audio) {
            audio.volume = newVolume;
            setVolume(newVolume);
            if (newVolume > 0 && isMuted) {
                setIsMuted(false);
                audio.muted = false;
            }
        }
    };

    // Toggle mute
    const toggleMute = () => {
        const audio = audioRef?.current;
        if (audio) {
            audio.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    // Format time as MM:SS
    const formatTime = (time) => {
        if (isNaN(time)) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    // Progress percentage
    const progress = duration ? (currentTime / duration) * 100 : 0;

    return {
        isPlaying,
        currentTime,
        duration,
        volume,
        isMuted,
        isLoading,
        error,
        progress,
        play,
        pause,
        toggle,
        seek,
        changeVolume,
        toggleMute,
        formatTime
    };
};

export default useAudioPlayer;