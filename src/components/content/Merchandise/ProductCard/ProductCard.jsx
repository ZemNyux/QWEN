import React from 'react';
import styled from 'styled-components';
import { useCart } from '../../../../context/CartContext';

const Card = styled.div`
  background: linear-gradient(135deg, #1a0000, #2a0000);
  border: 2px solid #8b0000;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(255, 0, 0, 0.3);
    border-color: #ff0000;
  }
`;

const Image = styled.div`
  width: 100%;
  height: 250px;
  background: linear-gradient(135deg, #330000, #1a0000);
  border-radius: 8px;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 5rem;
  overflow: hidden;
`;

const Name = styled.h3`
  color: #fff;
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
`;

const Description = styled.p`
  color: #aaa;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  line-height: 1.4;
`;

const Price = styled.p`
  color: #ff0000;
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const Button = styled.button`
  background: linear-gradient(45deg, #ff0000, #8b0000);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  width: 100%;
  transition: all 0.2s;
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 15px rgba(255, 0, 0, 0.4);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image
        });
    };

    return (
        <Card>
            <Image>
                {product.emoji || '🛍️'}
            </Image>
            <Name>{product.name}</Name>
            <Description>{product.description}</Description>
            <Price>${product.price}</Price>
            <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
            >
                {product.inStock ? 'В корзину' : 'Нет в наличии'}
            </Button>
        </Card>
    );
};

export default ProductCard;