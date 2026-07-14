import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styled from 'styled-components';

const Container = styled.div`
    max-width: 600px;
    margin: 2rem auto;
    padding: 2rem;
    background: #1a0000;
    border: 2px solid #8b0000;
    border-radius: 12px;
`;

const Title = styled.h1`
    color: #ff0000;
    text-align: center;
    margin-bottom: 2rem;
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const Input = styled.input`
    padding: 0.75rem;
    background: #000;
    border: 2px solid #330000;
    border-radius: 6px;
    color: #fff;
`;

const Button = styled.button`
    background: linear-gradient(45deg, #ff0000, #8b0000);
    color: white;
    border: none;
    padding: 1rem;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
`;

const Checkout = () => {
    const navigate = useNavigate();
    const { total, clearCart } = useCart();

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Заказ оформлен! 🔥');
        clearCart();
        navigate('/');
    };

    return (
        <Container>
            <Title>🔥 Оформление заказа</Title>
            <Form onSubmit={handleSubmit}>
                <Input type="email" placeholder="Email" required />
                <Input type="text" placeholder="Имя" required />
                <Input type="text" placeholder="Адрес доставки" required />
                <Input type="text" placeholder="Город" required />
                <Input type="text" placeholder="Индекс" required />

                <div style={{
                    background: '#000',
                    padding: '1rem',
                    borderRadius: '6px',
                    textAlign: 'center',
                    marginTop: '1rem'
                }}>
                    <p style={{ color: '#aaa' }}>Итого к оплате:</p>
                    <p style={{ color: '#ff0000', fontSize: '2rem', fontWeight: 'bold' }}>
                        ${total.toFixed(2)}
                    </p>
                </div>

                <Button type="submit">
                    Оплатить ${total.toFixed(2)}
                </Button>
            </Form>
        </Container>
    );
};

export default Checkout;