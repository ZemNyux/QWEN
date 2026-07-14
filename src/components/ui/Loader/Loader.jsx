import React from 'react';
import styled from 'styled-components';

const LoaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  min-height: 300px;
`;

const Spinner = styled.div`
  width: 50px;
  height: 50px;
  border: 4px solid #1a0000;
  border-top: 4px solid #ff0000;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const Text = styled.p`
  color: #8b0000;
  margin-top: 1rem;
  font-size: 1rem;
  animation: pulse 1.5s ease-in-out infinite;
  
  @keyframes pulse {
    0%, 100% { opacity: 0.5; }
    50% { opacity: 1; }
  }
`;

const Loader = ({ message = 'Загрузка...' }) => {
    return (
        <LoaderContainer>
            <Spinner />
            <Text>{message}</Text>
        </LoaderContainer>
    );
};

export default Loader;