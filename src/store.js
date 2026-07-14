import { configureStore } from '@reduxjs/toolkit';

// Простой reducer
const appReducer = (state = { user: null, theme: 'dark' }, action) => {
    switch (action.type) {
        case 'SET_USER':
            return { ...state, user: action.payload };
        case 'SET_THEME':
            return { ...state, theme: action.payload };
        default:
            return state;
    }
};

export const store = configureStore({
    reducer: {
        app: appReducer
    }
});

export default store;