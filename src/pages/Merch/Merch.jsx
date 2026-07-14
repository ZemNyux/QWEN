import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Title = styled.h1`
  text-align: center;
  color: #ff0000;
  font-size: 2.5rem;
  margin-bottom: 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
`;

const ProductCard = styled.div`
  background: linear-gradient(135deg, #1a0000, #2a0000);
  border: 2px solid #8b0000;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: transform 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(255, 0, 0, 0.3);
  }
`;

const ProductImage = styled.div`
  width: 100%;
  height: 250px;
  background: #000;
  border-radius: 8px;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
`;

const ProductName = styled.h3`
  color: #fff;
  margin-bottom: 0.5rem;
`;

const ProductPrice = styled.p`
  color: #ff0000;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const BuyButton = styled.button`
  background: linear-gradient(45deg, #ff0000, #8b0000);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.2s;
  
  &:hover {
    transform: scale(1.05);
  }
`;

const mockProducts = [
    { id: 1, name: 'City Morgue Hoodie', price: 65, image: '👕' },
    { id: 2, name: 'Vol 1 Vinyl', price: 35, image: '💿' },
    { id: 3, name: 'Skull & Bones Tee', price: 30, image: '👕' },
    { id: 4, name: 'Trap Metal Cap', price: 25, image: '🧢' },
    { id: 5, name: 'Poster Set', price: 20, image: '️' },
    { id: 6, name: 'Sticker Pack', price: 10, image: '🔖' },
];

const Merch = () => {
    return (
        <Container>
            <Title>🛒 Официальный Мерч</Title>
            <Grid>
                {mockProducts.map(product => (
                    <ProductCard key={product.id}>
                        <ProductImage style={{ fontSize: '5rem' }}>
                            {product.image}
                        </ProductImage>
                        <ProductName>{product.name}</ProductName>
                        <ProductPrice>${product.price}</ProductPrice>
                        <BuyButton>В корзину</BuyButton>
                    </ProductCard>
                ))}
            </Grid>
        </Container>
    );
};

export default Merch;