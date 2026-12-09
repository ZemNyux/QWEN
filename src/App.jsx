import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './store';
import { CartProvider } from './context/CartContext.jsx';
import { AppProvider } from './context/AppContext.jsx';
import Layout from './components/layout/Layout/Layuot.jsx';
import Home from './pages/Home/Home.jsx';
import Biography from './pages/Biography/Biography.jsx';
import Music from './pages/Music/Music.jsx';
import Merch from './pages/Merch/Merch.jsx';
import Concerts from './pages/Concerts/Concerts.jsx';
import Cart from './pages/Cart/Cart.jsx';
import Checkout from './pages/Checkout/Checkout.jsx';
import Admin from './pages/Admin/Admin.jsx';
import { Link } from 'react-router-dom';
import './styles/globals.css';

// Configure TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function App() {
  return (
      <QueryClientProvider client={queryClient}>
        <ReduxProvider store={store}>
          <AppProvider>
            <CartProvider>
              <Router>
                <Layout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/biography" element={<Biography />} />
                    <Route path="/music" element={<Music />} />
                    <Route path="/merch" element={<Merch />} />
                    <Route path="/concerts" element={<Concerts />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/admin/*" element={<Admin />} />
                    <Route path="*" element={<main><h1>Страница не найдена</h1><Link to="/">На главную</Link></main>} />
                  </Routes>
                </Layout>
              </Router>
            </CartProvider>
          </AppProvider>
        </ReduxProvider>
      </QueryClientProvider>
  );
}

export default App;