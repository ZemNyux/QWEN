import React, { useState } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const ImageCard = styled.div`
  background: #1a0000;
  border: 2px solid #8b0000;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(255, 0, 0, 0.3);
  }
`;

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 250px;
  background: linear-gradient(135deg, #330000, #1a0000);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
`;

const Caption = styled.p`
  padding: 1rem;
  color: #aaa;
  text-align: center;
`;

const Title = styled.h1`
  color: #ff0000;
  text-align: center;
  margin-bottom: 2rem;
`;

const Gallery = () => {
    const images = [
        { id: 1, emoji: '🔥', caption: 'City Morgue Live' },
        { id: 2, emoji: '🎤', caption: 'ZillaKami' },
        { id: 3, emoji: '🎸', caption: 'SosMula' },
        { id: 4, emoji: '💀', caption: 'Trap Metal' }
    ];

    return (
        <Container>
            <Title>📸 Галерея</Title>
            <Grid>
                {images.map(img => (
                    <ImageCard key={img.id}>
                        <ImagePlaceholder>{img.emoji}</ImagePlaceholder>
                        <Caption>{img.caption}</Caption>
                    </ImageCard>
                ))}
            </Grid>
        </Container>
    );
};

export default Gallery;