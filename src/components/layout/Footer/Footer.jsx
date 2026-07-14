import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: linear-gradient(180deg, #0a0a0a 0%, #000 100%);
  border-top: 2px solid #330000;
  padding: 3rem 2rem 2rem;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    color: #ff0000;
    font-size: 1.2rem;
    margin-bottom: 1rem;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  
  p, a {
    color: #666;
    text-decoration: none;
    line-height: 1.8;
    transition: color 0.2s;
    
    &:hover {
      color: #ff0000;
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  
  a {
    width: 40px;
    height: 40px;
    background: #1a0000;
    border: 2px solid #8b0000;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    
    &:hover {
      background: #ff0000;
      border-color: #ff0000;
      transform: translateY(-3px);
    }
  }
`;

const FooterBottom = styled.div`
  max-width: 1200px;
  margin: 2rem auto 0;
  padding-top: 2rem;
  border-top: 1px solid #220000;
  text-align: center;
  color: #444;
  font-size: 0.9rem;
`;

const Footer = () => {
    return (
        <FooterContainer>
            <FooterContent>
                <FooterSection>
                    <h3>City Morgue 🔥</h3>
                    <p>
                        Trap Metal дуэт из Нью-Йорка.<br/>
                        ZillaKami & SosMula.<br/>
                        Hell or High Water.
                    </p>
                </FooterSection>

                <FooterSection>
                    <h3>Навигация</h3>
                    <p>
                        <Link to="/music">Музыка</Link><br/>
                        <Link to="/merch">Мерч</Link><br/>
                        <Link to="/concerts">Концерты</Link><br/>
                        <Link to="/biography">История</Link>
                    </p>
                </FooterSection>

                <FooterSection>
                    <h3>Соцсети</h3>
                    <p>Следите за нами:</p>
                    <SocialLinks>
                        <a href="#" title="Instagram">📷</a>
                        <a href="#" title="Twitter"></a>
                        <a href="#" title="YouTube">▶️</a>
                        <a href="#" title="Spotify">🎵</a>
                    </SocialLinks>
                </FooterSection>

                <FooterSection>
                    <h3>Контакты</h3>
                    <p>
                        Booking: booking@citymorgue.com<br/>
                        Management: mgmt@citymorgue.com
                    </p>
                </FooterSection>
            </FooterContent>

            <FooterBottom>
                <p>© 2024 City Morgue. All rights reserved. 🩸</p>
                <p style={{ marginTop: '0.5rem' }}>
                    <Link to="/admin">Admin Panel</Link>
                </p>
            </FooterBottom>
        </FooterContainer>
    );
};

export default Footer;