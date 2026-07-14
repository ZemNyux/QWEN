import React, { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, register as apiRegister, logout as apiLogout } from '../services/auth';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useLocalStorage('cityMorgueUser', null);
    const [token, setToken] = useLocalStorage('cityMorgueToken', null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Login
    const login = async (email, password) => {
        try {
            setIsLoading(true);
            setError(null);
            const response = await apiLogin(email, password);
            setUser(response.user);
            setToken(response.token);
            return response;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    // Register
    const register = async (userData) => {
        try {
            setIsLoading(true);
            setError(null);
            const response = await apiRegister(userData);
            setUser(response.user);
            setToken(response.token);
            return response;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    // Logout
    const logout = () => {
        apiLogout();
        setUser(null);
        setToken(null);
        setError(null);
    };

    // Check if user is authenticated
    const isAuthenticated = !!token && !!user;

    // Check if user is admin
    const isAdmin = user?.role === 'admin';

    // Clear error
    const clearError = () => {
        setError(null);
    };

    const value = {
        user,
        token,
        isLoading,
        error,
        isAuthenticated,
        isAdmin,
        login,
        register,
        logout,
        clearError
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export default AuthContext;