import React from 'react';
import styled from 'styled-components';
import ProductCard from '../ProductCard/ProductCard';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
`;

const Title = styled.h1`
  color: #ff0000;
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-shadow: 0 0 15px rgba(255, 0, 0, 0.7);
`;

const ProductList = ({ products, category }) => {
    const filteredProducts = category
        ? products.filter(p => p.category === category)
        : products;

    return (
        <Container>
            <Title>🛒 Мерч City Morgue</Title>
            <Grid>
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </Grid>
        </Container>
    );
};

export default ProductList;