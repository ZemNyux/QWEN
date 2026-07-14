// App Constants
export const APP_NAME = 'City Morgue';
export const APP_VERSION = '1.0.0';

// API Configuration
export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    TIMEOUT: 10000,
    RETRIES: 3
};

// Local Storage Keys
export const STORAGE_KEYS = {
    CART: 'cityMorgueCart',
    USER: 'cityMorgueUser',
    TOKEN: 'cityMorgueToken',
    THEME: 'cityMorgueTheme',
    ORDERS: 'cityMorgueOrders'
};

// Route Paths
export const ROUTES = {
    HOME: '/',
    MUSIC: '/music',
    BIOGRAPHY: '/biography',
    MERCH: '/merch',
    CONCERTS: '/concerts',
    CART: '/cart',
    CHECKOUT: '/checkout',
    ADMIN: '/admin',
    ADMIN_PRODUCTS: '/admin/products',
    ADMIN_ORDERS: '/admin/orders',
    NOT_FOUND: '*'
};

// Product Categories
export const CATEGORIES = {
    CLOTHING: 'clothing',
    MUSIC: 'music',
    ACCESSORIES: 'accessories',
    LIMITED: 'limited'
};

// Order Statuses
export const ORDER_STATUS = {
    PENDING: 'pending',
    PROCESSING: 'processing',
    SHIPPED: 'shipped',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled'
};

// User Roles
export const USER_ROLES = {
    ADMIN: 'admin',
    CUSTOMER: 'customer'
};

// Pagination
export const PAGINATION = {
    DEFAULT_PAGE_SIZE: 12,
    MAX_PAGE_SIZE: 50
};

// Validation
export const VALIDATION = {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE_REGEX: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
    PASSWORD_MIN_LENGTH: 8
};

// Theme
export const THEME = {
    COLORS: {
        PRIMARY: '#ff0000',
        SECONDARY: '#8b0000',
        DARK: '#0a0a0a',
        DARKER: '#000000',
        LIGHT: '#ffffff',
        TEXT: '#ffffff',
        TEXT_DIM: '#aaaaaa'
    }
};

export default {
    APP_NAME,
    APP_VERSION,
    API_CONFIG,
    STORAGE_KEYS,
    ROUTES,
    CATEGORIES,
    ORDER_STATUS,
    USER_ROLES,
    PAGINATION,
    VALIDATION,
    THEME
};