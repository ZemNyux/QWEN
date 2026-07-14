import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { useCart } from '../../../context/CartContext';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: linear-gradient(90deg, #1a0000, #2a0000);
  border-bottom: 3px solid #8b0000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  z-index: 1000;
  box-shadow: 0 4px 20px rgba(139, 0, 0, 0.6);
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 900;
  color: #fff;
  text-decoration: none;
  text-shadow: 0 0 10px #ff0000;
  letter-spacing: 2px;
  transition: transform 0.2s;
  
  &:hover {
    transform: scale(1.05);
  }
  
  span {
    color: #ff0000;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;
  align-items: center;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  color: ${props => props.$active ? '#ff0000' : '#aaa'};
  text-decoration: none;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 1px;
  transition: all 0.2s;
  position: relative;
  
  &:hover {
    color: #ff0000;
    text-shadow: 0 0 10px rgba(255, 0, 0, 0.7);
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: #ff0000;
    transition: width 0.2s;
  }
  
  &:hover::after {
    width: 100%;
  }
`;

const CartLink = styled(Link)`
  background: linear-gradient(45deg, #ff0000, #8b0000);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 0, 0, 0.4);
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #fff;
  font-size: 2rem;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const Header = () => {
    const location = useLocation();
    const { itemCount } = useCart();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActive = (path) => location.pathname === path;

    return (
        <HeaderContainer>
            <Logo to="/">
                CITY <span>MORGUE</span> 🔥
            </Logo>

            <Nav>
                <NavLink to="/" $active={isActive('/')}>
                    Главная
                </NavLink>
                <NavLink to="/music" $active={isActive('/music')}>
                    Музыка
                </NavLink>
                <NavLink to="/biography" $active={isActive('/biography')}>
                    История
                </NavLink>
                <NavLink to="/merch" $active={isActive('/merch')}>
                    Мерч
                </NavLink>
                <NavLink to="/concerts" $active={isActive('/concerts')}>
                    Концерты
                </NavLink>

                <CartLink to="/cart">
                    🛒 Корзина
                    {itemCount > 0 && (
                        <span style={{
                            background: '#000',
                            padding: '0.2rem 0.5rem',
                            borderRadius: '50%',
                            fontSize: '0.8rem'
                        }}>
              {itemCount}
            </span>
                    )}
                </CartLink>
            </Nav>

            <MobileMenuButton onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                ☰
            </MobileMenuButton>
        </HeaderContainer>
    );
};

export default Header;