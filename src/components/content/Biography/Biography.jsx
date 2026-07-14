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
`;

const Text = styled.p`
  color: #ccc;
  line-height: 1.8;
  margin-bottom: 1rem;
`;

const Biography = () => {
    return (
        <Container>
            <Section>
                <Title> Начало (2017)</Title>
                <Text>
                    City Morgue — дуэт из Бруклина: ZillaKami и SosMula.
                    Создали жанр Trap Metal в 2017 году.
                </Text>
            </Section>

            <Section>
                <Title>📀 Дискография</Title>
                <Text>
                    • Vol 1: Hell or High Water (2018)<br/>
                    • Vol 2: As Good As Dead (2019)<br/>
                    • Vol 3: Bottom of the Barrel (2021)<br/>
                    • My Bloody America (2023)
                </Text>
            </Section>
        </Container>
    );
};

export default Biography;