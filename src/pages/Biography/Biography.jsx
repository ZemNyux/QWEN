import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Container = styled.div`
    max-width: 900px;
    margin: 0 auto;
    padding: 2rem;
`;

const Section = styled(motion.section)`
    margin-bottom: 3rem;
    padding: 2rem;
    background: linear-gradient(135deg, #1a0000, #2a0000);
    border: 2px solid #8b0000;
    border-radius: 12px;
`;

const Title = styled.h2`
    color: #ff0000;
    font-size: 2rem;
    margin-bottom: 1rem;
    text-shadow: 0 0 10px rgba(255, 0, 0, 0.7);
`;

const Text = styled.p`
    color: #ccc;
    line-height: 1.8;
    margin-bottom: 1rem;
`;

const Highlight = styled.span`
    color: #ff0000;
    font-weight: bold;
`;

const Biography = () => {
    return (
        <Container>
            <Section
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Title>🔥 Начало (2017)</Title>
                <Text>
                    <Highlight>City Morgue</Highlight> — это хип-хоп дуэт из Бруклина,
                    состоящий из <Highlight>ZillaKami</Highlight> (Junius Rogers) и
                    <Highlight> SosMula</Highlight> (Vinicius Sosa).
                </Text>
                <Text>
                    Они встретились в 2017 году и создали новый жанр — <Highlight>Trap Metal</Highlight>,
                    смешав агрессивный трэп с элементами панк-рока и металла.
                </Text>
            </Section>

            <Section
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <Title>📀 Первый альбом (2018)</Title>
                <Text>
                    Их дебютный микстейп <Highlight>&quot;City Morgue Vol 1: Hell or High Water&quot;</Highlight>
                    вышел 13 октября 2018 года и включал хиты:
                </Text>
                <ul style={{ color: '#aaa', paddingLeft: '2rem' }}>
                    <li>SHINNERS 13</li>
                    <li>33rd Blakk Glass</li>
                    <li>NECK BRACE</li>
                    <li>SKULL & BONES</li>
                </ul>
            </Section>

            <Section
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <Title>🎵 Дискография</Title>
                <Text>
                    • <Highlight>Vol 1: Hell or High Water</Highlight> (2018)<br/>
                    • <Highlight>Vol 2: As Good As Dead</Highlight> (2019)<br/>
                    • <Highlight>Vol 3: Bottom of the Barrel</Highlight> (2021)<br/>
                    • <Highlight>My Bloody America</Highlight> (2023)
                </Text>
            </Section>

            <Section
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
            >
                <Title>🎤 О чем их тексты</Title>
                <Text>
                    City Morgue рэпуют о:
                </Text>
                <ul style={{ color: '#aaa', paddingLeft: '2rem' }}>
                    <li>Уличной жизни и насилии</li>
                    <li>Борьбе с системой</li>
                    <li>Личных демонах и депрессии</li>
                    <li>Верности и братстве</li>
                    <li>Агрессии и бунте</li>
                </ul>
            </Section>

            <Section
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
            >
                <Title> Соло карьеры</Title>
                <Text>
                    Оба участника также выпускают сольную музыку:
                </Text>
                <Text>
                    <Highlight>ZillaKami</Highlight> — более метал/рок звучание<br/>
                    <Highlight>SosMula</Highlight> — классический трэп
                </Text>
            </Section>
        </Container>
    );
};

export default Biography;