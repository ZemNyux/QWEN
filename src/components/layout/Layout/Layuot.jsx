import React from 'react';
import { Outlet } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';

const LayoutWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #0a0a0a;
`;

const MainContent = styled.main`
  flex: 1;
  padding-top: 60px; /* Отступ для фиксированного хедера */
`;

const Layout = ({ children }) => {
    return (
        <LayoutWrapper>
            <Header />
            <MainContent>
                <Outlet /> {/* Для React Router */}
                {children} {/* Для вложенных компонентов */}
            </MainContent>
            <Footer />
        </LayoutWrapper>
    );
};

export default Layout;