import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
`;

const Title = styled.h1`
  text-align: center;
  color: #ff0000;
  font-size: 2.5rem;
  margin-bottom: 2rem;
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

const ConcertInfo = styled.div`
  h3 {
    color: #fff;
    margin-bottom: 0.5rem;
  }
  p {
    color: #aaa;
    margin: 0.25rem 0;
  }
`;

const TicketButton = styled.button`
  background: #ff0000;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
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
        },
        {
            id: 2,
            artist: 'ZillaKami Solo',
            venue: 'Brooklyn Steel',
            city: 'Brooklyn, NY',
            date: '22 Апреля 2024',
            time: '21:00'
        }
    ];

    return (
        <Container>
            <Title> Ближайшие Концерты</Title>
            {concerts.map(concert => (
                <ConcertCard key={concert.id}>
                    <ConcertInfo>
                        <h3>{concert.artist}</h3>
                        <p>📍 {concert.venue} — {concert.city}</p>
                        <p>📅 {concert.date} | ⏰ {concert.time}</p>
                    </ConcertInfo>
                    <TicketButton>Билеты</TicketButton>
                </ConcertCard>
            ))}
        </Container>
    );
};

export default Concerts;