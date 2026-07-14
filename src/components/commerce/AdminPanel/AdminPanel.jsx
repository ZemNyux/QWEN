import React, { useState } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 2rem;
`;

const Title = styled.h1`
  color: #ff0000;
  text-align: center;
  margin-bottom: 2rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
`;

const StatCard = styled.div`
  background: linear-gradient(135deg, #1a0000, #2a0000);
  border: 2px solid #8b0000;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 3rem;
  color: #ff0000;
  font-weight: bold;
`;

const StatLabel = styled.p`
  color: #aaa;
  margin-top: 0.5rem;
`;

const AdminPanel = () => {
    const [stats] = useState({
        orders: 42,
        products: 28,
        users: 156,
        revenue: 3850
    });

    return (
        <Container>
            <Title>🔧 Admin Panel</Title>

            <StatsGrid>
                <StatCard>
                    <StatNumber>{stats.orders}</StatNumber>
                    <StatLabel>Заказов</StatLabel>
                </StatCard>
                <StatCard>
                    <StatNumber>{stats.products}</StatNumber>
                    <StatLabel>Товаров</StatLabel>
                </StatCard>
                <StatCard>
                    <StatNumber>{stats.users}</StatNumber>
                    <StatLabel>Пользователей</StatLabel>
                </StatCard>
                <StatCard>
                    <StatNumber>${stats.revenue}</StatNumber>
                    <StatLabel>Выручка</StatLabel>
                </StatCard>
            </StatsGrid>

            <div style={{
                background: '#1a0000',
                border: '2px solid #8b0000',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center',
                color: '#aaa'
            }}>
                <p>Панель управления в разработке...</p>
            </div>
        </Container>
    );
};

export default AdminPanel;