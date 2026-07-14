import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  gap: 1rem;
  padding: 1rem 2rem;
  background: rgba(26, 0, 0, 0.8);
  border-bottom: 2px solid #8b0000;
  flex-wrap: wrap;
  justify-content: center;
`;

const Button = styled.button`
  background: ${props => props.$active ? '#ff0000' : '#330000'};
  color: white;
  border: 2px solid #8b0000;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.2s;
  text-transform: uppercase;
  font-size: 0.9rem;
  
  &:hover {
    background: #8b0000;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 0, 0, 0.3);
  }
  
  ${props => props.$active && `
    box-shadow: 0 0 15px rgba(255, 0, 0, 0.6);
  `}
`;

const categories = [
    { id: 'all', name: 'Все', emoji: '' },
    { id: 'clothing', name: 'Одежда', emoji: '👕' },
    { id: 'music', name: 'Музыка', emoji: '💿' },
    { id: 'accessories', name: 'Аксессуары', emoji: '🧢' },
    { id: 'limited', name: 'Limited', emoji: '' }
];

const CategoryFilter = ({ selectedCategory, onSelectCategory }) => {
    return (
        <Container>
            {categories.map(cat => (
                <Button
                    key={cat.id}
                    $active={selectedCategory === cat.id}
                    onClick={() => onSelectCategory(cat.id)}
                >
                    {cat.emoji} {cat.name}
                </Button>
            ))}
        </Container>
    );
};

export default CategoryFilter;