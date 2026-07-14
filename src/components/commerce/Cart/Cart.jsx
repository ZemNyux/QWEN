import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 800px;
  margin: 2rem auto;
  padding: 2rem;
`;

const Title = styled.h1`
  color: #ff0000;
  text-align: center;
  margin-bottom: 2rem;
`;

const CartItem = styled.div`
  background: #1a0000;
  border: 2px solid #8b0000;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Cart = () => {
    const { items, total, removeFromCart } = useCart();

    if (items.length === 0) {
        return (
            <Container>
                <Title> Корзина пуста</Title>
                <Link to="/merch" style={{ color: '#ff0000', display: 'block', textAlign: 'center' }}>
                    ← Вернуться к мерчу
                </Link>
            </Container>
        );
    }

    return (
        <Container>
            <Title>🛒 Ваша Корзина</Title>
            {items.map(item => (
                <CartItem key={item.id}>
                    <div>
                        <h3 style={{ color: '#fff' }}>{item.name}</h3>
                        <p style={{ color: '#aaa' }}>Количество: {item.quantity}</p>
                    </div>
                    <div>
                        <p style={{ color: '#ff0000', fontWeight: 'bold' }}>
                            ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <button
                            onClick={() => removeFromCart(item.id)}
                            style={{
                                background: '#8b0000',
                                color: 'white',
                                border: 'none',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Удалить
                        </button>
                    </div>
                </CartItem>
            ))}
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <h2 style={{ color: '#fff', marginBottom: '1rem' }}>
                    Итого: ${total.toFixed(2)}
                </h2>
                <Link
                    to="/checkout"
                    style={{
                        display: 'inline-block',
                        background: 'linear-gradient(45deg, #ff0000, #8b0000)',
                        color: 'white',
                        padding: '1rem 2rem',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        fontWeight: 'bold'
                    }}
                >
                    Оформить заказ →
                </Link>
            </div>
        </Container>
    );
};

export default Cart;