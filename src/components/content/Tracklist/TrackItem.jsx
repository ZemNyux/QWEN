import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useAudioPlayer } from '../../../hooks/useAudioPlayer';

const TrackCard = styled(motion.div)`
  background: linear-gradient(135deg, #1a0000 0%, #330000 100%);
  border: 2px solid #8b0000;
  border-radius: 8px;
  padding: 1rem;
  margin: 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    border-color: #ff0000;
    box-shadow: 0 0 20px rgba(255, 0, 0, 0.5);
    transform: translateX(5px);
  }
  
  &.playing {
    border-color: #ff0000;
    animation: pulse 1s infinite;
  }
  
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 10px rgba(255, 0, 0, 0.5); }
    50% { box-shadow: 0 0 30px rgba(255, 0, 0, 0.9); }
  }
`;

const TrackInfo = styled.div`
  flex: 1;
`;

const TrackTitle = styled.h3`
  color: #fff;
  font-size: 1.1rem;
  font-weight: bold;
  margin: 0;
  text-shadow: 0 0 5px rgba(255, 0, 0, 0.7);
`;

const TrackMeta = styled.p`
  color: #aaa;
  font-size: 0.9rem;
  margin: 0.25rem 0 0;
`;

const PlayButton = styled.button`
  background: ${props => props.$isPlaying ? '#ff0000' : '#8b0000'};
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: #ff0000;
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const formatDuration = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

const TrackItem = ({ track, onTrackSelect }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);
    const { play, pause } = useAudioPlayer(audioRef);

    const handlePlay = async (e) => {
        e.stopPropagation();
        try {
            if (isPlaying) {
                pause();
                setIsPlaying(false);
            } else {
                // Pause other tracks
                document.querySelectorAll('audio').forEach(audio => {
                    if (audio !== audioRef.current) {
                        audio.pause();
                    }
                });
                await play(track.audioUrl);
                setIsPlaying(true);
                onTrackSelect?.(track);
            }
        } catch (error) {
            console.error('Error playing track:', error);
        }
    };

    const handleEnded = () => {
        setIsPlaying(false);
    };

    return (
        <TrackCard
            className={isPlaying ? 'playing' : ''}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onTrackSelect?.(track)}
        >
            <PlayButton
                $isPlaying={isPlaying}
                onClick={handlePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
            >
                {isPlaying ? '⏸' : '▶'}
            </PlayButton>

            <TrackInfo>
                <TrackTitle>{track.name}</TrackTitle>
                <TrackMeta>
                    {track.album} • {formatDuration(track.duration)}
                    {track.meaning && <span> • {track.meaning}</span>}
                </TrackMeta>
            </TrackInfo>

            <audio
                ref={audioRef}
                src={track.audioUrl}
                onEnded={handleEnded}
                onError={(e) => console.error('Audio error:', e)}
            />
        </TrackCard>
    );
};

export default React.memo(TrackItem);