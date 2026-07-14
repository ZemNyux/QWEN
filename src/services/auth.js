import { STORAGE_KEYS } from '../utils/constants';

// Mock user database
const mockUsers = [
    {
        id: '1',
        email: 'admin@citymorgue.com',
        password: 'admin123',
        role: 'admin',
        name: 'Admin'
    },
    {
        id: '2',
        email: 'user@example.com',
        password: 'user123',
        role: 'customer',
        name: 'User'
    }
];

// Generate simple JWT-like token
const generateToken = (user) => {
    const payload = {
        id: user.id,
        email: user.email,
        role: user.role,
        exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
    };
    return btoa(JSON.stringify(payload));
};

// Verify token
const verifyToken = (token) => {
    try {
        const payload = JSON.parse(atob(token));
        if (Date.now() > payload.exp) {
            return null;
        }
        return payload;
    } catch (error) {
        return null;
    }
};

// Login
export const login = async (email, password) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const user = mockUsers.find(u => u.email === email && u.password === password);

    if (!user) {
        throw new Error('Invalid credentials');
    }

    const token = generateToken(user);

    // Store token
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify({
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name
    }));

    return {
        user: {
            id: user.id,
            email: user.email,
            role: user.role,
            name: user.name
        },
        token
    };
};

// Register
export const register = async (userData) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check if user exists
    const exists = mockUsers.find(u => u.email === userData.email);
    if (exists) {
        throw new Error('User already exists');
    }

    const newUser = {
        id: Date.now().toString(),
        email: userData.email,
        password: userData.password,
        role: 'customer',
        name: userData.name || userData.email.split('@')[0]
    };

    mockUsers.push(newUser);

    const token = generateToken(newUser);

    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify({
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
        name: newUser.name
    }));

    return {
        user: {
            id: newUser.id,
            email: newUser.email,
            role: newUser.role,
            name: newUser.name
        },
        token
    };
};

// Logout
export const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
};

// Get current user
export const getCurrentUser = () => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (!token) return null;

    const payload = verifyToken(token);
    if (!payload) {
        logout();
        return null;
    }

    return payload;
};

// Check if user is admin
export const isAdmin = () => {
    const user = getCurrentUser();
    return user?.role === 'admin';
};

// Check if user is authenticated
export const isAuthenticated = () => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (!token) return false;

    const payload = verifyToken(token);
    return payload !== null;
};

export default {
    login,
    register,
    logout,
    getCurrentUser,
    isAdmin,
    isAuthenticated
};