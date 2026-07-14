import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import { fetchTracks } from "../../../services/api.js";
import TrackItem from './TrackItem.jsx';
import Loader from "../../ui/Loader/Loader.jsx";

const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  max-width: 800px;
  margin: 0 auto;
`;

const FilterBar = styled.div`
  display: flex;
  gap: 0.5rem;
  padding: 1rem;
  background: rgba(26, 0, 0, 0.8);
  border-bottom: 2px solid #8b0000;
  margin-bottom: 1rem;
`;

const FilterButton = styled.button`
  background: ${props => props.$active ? '#ff0000' : '#330000'};
  color: white;
  border: 1px solid #8b0000;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: #8b0000;
  }
`;

const TrackList = ({ onTrackSelect, albumFilter = null }) => {
    const [filter, setFilter] = useState('all');

    const { data: tracks, isLoading, error, refetch } = useQuery({
        queryKey: ['tracks', albumFilter],
        queryFn: () => fetchTracks(albumFilter),
        staleTime: 5 * 60 * 1000,
        cacheTime: 10 * 60 * 1000
    });

    const filteredTracks = tracks?.filter(track => {
        if (filter === 'all') return true;
        if (filter === 'popular') return track.plays > 1000000;
        if (filter === 'new') {
            const trackDate = new Date(track.releaseDate);
            const monthAgo = new Date();
            monthAgo.setMonth(monthAgo.getMonth() - 1);
            return trackDate > monthAgo;
        }
        return true;
    }) || [];

    if (isLoading) {
        return <Loader message="Loading tracks from the morgue..." />;
    }

    if (error) {
        return (
            <ListContainer>
                <p style={{ color: '#ff0000', textAlign: 'center' }}>
                    Error loading tracks: {error.message}
                </p>
                <button onClick={refetch} style={{ margin: '0 auto', display: 'block' }}>
                    Retry
                </button>
            </ListContainer>
        );
    }

    return (
        <>
            <FilterBar>
                <FilterButton
                    $active={filter === 'all'}
                    onClick={() => setFilter('all')}
                >
                    All Tracks
                </FilterButton>
                <FilterButton
                    $active={filter === 'popular'}
                    onClick={() => setFilter('popular')}
                >
                    Popular
                </FilterButton>
                <FilterButton
                    $active={filter === 'new'}
                    onClick={() => setFilter('new')}
                >
                    New Releases
                </FilterButton>
            </FilterBar>

            <ListContainer role="list">
                {filteredTracks.map((track, index) => (
                    <TrackItem
                        key={track.id}
                        track={track}
                        onTrackSelect={onTrackSelect}
                    />
                ))}
            </ListContainer>
        </>
    );
};

export default TrackList;