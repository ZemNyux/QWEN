import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TrackItem from '../../src/components/content/TrackList/TrackItem.jsx';

// Mock the audio API
global.Audio = class {
    constructor(src) {
        this.src = src;
        this.paused = true;
    }
    play() {
        this.paused = false;
        return Promise.resolve();
    }
    pause() {
        this.paused = true;
    }
    addEventListener() {}
    removeEventListener() {}
};

describe('TrackItem Component', () => {
    const mockTrack = {
        id: 'test-track',
        name: 'Test Track',
        album: 'Test Album',
        duration: 180,
        audioUrl: '/test.mp3',
        meaning: 'Test meaning'
    };

    test('renders track information correctly', () => {
        render(<TrackItem track={mockTrack} />);

        expect(screen.getByText('Test Track')).toBeInTheDocument();
        expect(screen.getByText(/Test Album/)).toBeInTheDocument();
        expect(screen.getByText(/3:00/)).toBeInTheDocument(); // 180 seconds = 3:00
    });

    test('play button toggles play state', async () => {
        const { container } = render(<TrackItem track={mockTrack} />);
        const playButton = screen.getByRole('button', { name: /play/i });

        // Initial state
        expect(playButton).toHaveTextContent('▶');

        // Click to play
        fireEvent.click(playButton);
        expect(playButton).toHaveTextContent('⏸');

        // Click to pause
        fireEvent.click(playButton);
        expect(playButton).toHaveTextContent('▶');
    });

    test('calls onTrackSelect when clicked', () => {
        const mockSelect = jest.fn();
        render(<TrackItem track={mockTrack} onTrackSelect={mockSelect} />);

        const trackCard = screen.getByRole('listitem');
        fireEvent.click(trackCard);

        expect(mockSelect).toHaveBeenCalledWith(mockTrack);
    });

    test('displays track meaning when available', () => {
        render(<TrackItem track={mockTrack} />);
        expect(screen.getByText(/Test meaning/)).toBeInTheDocument();
    });
});