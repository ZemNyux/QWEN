import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 1000px;
  margin: 2rem auto;
  padding: 2rem;
`;

const Title = styled.h1`
  color: #ff0000;
  text-align: center;
  margin-bottom: 2rem;
`;

const AdminPanel = () => {
    return (
        <Container>
            <Title>🔧 Admin Panel</Title>
            <p style={{ textAlign: 'center', color: '#aaa' }}>
                Панель администратора в разработке...
            </p>
        </Container>
    );
};

export default AdminPanel;