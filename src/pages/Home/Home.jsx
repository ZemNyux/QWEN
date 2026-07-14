import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Hero = styled.section`
    min-height: 80vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    background: linear-gradient(135deg, #000 0%, #1a0000 100%);
    padding: 2rem;
`;

const Title = styled(motion.h1)`
    font-size: 4rem;
    font-weight: 900;
    color: #fff;
    text-shadow: 0 0 20px #ff0000;
    margin-bottom: 1rem;
`;

const Subtitle = styled.p`
    font-size: 1.5rem;
    color: #aaa;
    max-width: 600px;
    margin-bottom: 2rem;
`;

const ButtonGroup = styled.div`
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    justify-content: center;
`;

const Button = styled(Link)`
    padding: 1rem 2rem;
    background: linear-gradient(45deg, #ff0000, #8b0000);
    color: white;
    text-decoration: none;
    border-radius: 8px;
    font-weight: bold;
    transition: transform 0.2s;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 30px rgba(255, 0, 0, 0.5);
    }
`;

const Home = () => {
    return (
        <Hero>
            <Title
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
            >
                CITY MORGUE 🔥🩸
            </Title>
            <Subtitle>
                Trap Metal из Нью-Йорка. ZillaKami & SosMula.
            </Subtitle>
            <ButtonGroup>
                <Button to="/music">▶ Слушать</Button>
                <Button to="/merch">🛒 Мерч</Button>
                <Button to="/biography"> История</Button>
            </ButtonGroup>
        </Hero>
    );
};

export default Home;