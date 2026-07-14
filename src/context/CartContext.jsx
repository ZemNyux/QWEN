import React, { createContext, useReducer, useContext, useEffect } from 'react';
import { Cart } from '../utils/classes/Cart';

const CartContext = createContext();

// Cart reducer for complex state management
const cartReducer = (state, action) => {
    try {
        switch (action.type) {
            case 'ADD_ITEM': {
                const newCart = new Cart(state.items);
                newCart.addItem(action.payload.product, action.payload.quantity);
                return { ...state, items: newCart.items, updatedAt: new Date() };
            }
            case 'REMOVE_ITEM': {
                const newCart = new Cart(state.items);
                newCart.removeItem(action.payload);
                return { ...state, items: newCart.items, updatedAt: new Date() };
            }
            case 'UPDATE_QUANTITY': {
                const newCart = new Cart(state.items);
                newCart.updateQuantity(action.payload.productId, action.payload.quantity);
                return { ...state, items: newCart.items, updatedAt: new Date() };
            }
            case 'CLEAR_CART':
                return { ...state, items: [], updatedAt: new Date() };
            case 'LOAD_CART':
                return { ...state, items: action.payload, updatedAt: new Date() };
            case 'SET_ERROR':
                return { ...state, error: action.payload, loading: false };
            case 'SET_LOADING':
                return { ...state, loading: action.payload };
            default:
                return state;
        }
    } catch (error) {
        console.error('Cart reducer error:', error);
        return { ...state, error: error.message };
    }
};

export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, {
        items: [],
        loading: false,
        error: null,
        updatedAt: null
    });

    // Load cart from localStorage on mount
    useEffect(() => {
        try {
            const savedCart = localStorage.getItem('cityMorgueCart');
            if (savedCart) {
                dispatch({ type: 'LOAD_CART', payload: JSON.parse(savedCart) });
            }
        } catch (error) {
            console.error('Failed to load cart:', error);
        }
    }, []);

    // Persist cart to localStorage
    useEffect(() => {
        try {
            localStorage.setItem('cityMorgueCart', JSON.stringify(state.items));
        } catch (error) {
            console.error('Failed to save cart:', error);
        }
    }, [state.items]);

    const addToCart = (product, quantity = 1) => {
        dispatch({ type: 'ADD_ITEM', payload: { product, quantity } });
    };

    const removeFromCart = (productId) => {
        dispatch({ type: 'REMOVE_ITEM', payload: productId });
    };

    const updateQuantity = (productId, quantity) => {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    const value = {
        ...state,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total: state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
        itemCount: state.items.reduce((count, item) => count + item.quantity, 0)
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};