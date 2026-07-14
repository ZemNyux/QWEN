import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
`;

const ConcertCard = styled.div`
  background: linear-gradient(135deg, #1a0000, #2a0000);
  border: 2px solid #8b0000;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h1`
  color: #ff0000;
  text-align: center;
  margin-bottom: 2rem;
`;

const Concerts = () => {
    const concerts = [
        {
            id: 1,
            artist: 'City Morgue',
            venue: 'The Fillmore',
            city: 'San Francisco, CA',
            date: '15 Марта 2024',
            time: '20:00'
        }
    ];

    return (
        <Container>
            <Title>🎤 Ближайшие Концерты</Title>
            {concerts.map(concert => (
                <ConcertCard key={concert.id}>
                    <div>
                        <h3 style={{ color: '#fff' }}>{concert.artist}</h3>
                        <p style={{ color: '#aaa' }}>{concert.venue} — {concert.city}</p>
                        <p style={{ color: '#aaa' }}>{concert.date} | {concert.time}</p>
                    </div>
                    <button style={{
                        background: '#ff0000',
                        color: 'white',
                        border: 'none',
                        padding: '1rem 2rem',
                        borderRadius: '6px',
                        cursor: 'pointer'
                    }}>
                        Билеты
                    </button>
                </ConcertCard>
            ))}
        </Container>
    );
};

export default Concerts;