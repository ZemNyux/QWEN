import React from 'react';
import styled from 'styled-components';
import TrackList from '../../components/content/Tracklist/TrackList';

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
`;

const Title = styled.h1`
  text-align: center;
  color: #ff0000;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-shadow: 0 0 15px rgba(255, 0, 0, 0.7);
`;

const Music = () => {
    return (
        <Container>
            <Title>🎵 Треки City Morgue</Title>
            <TrackList />
        </Container>
    );
};

export default Music;