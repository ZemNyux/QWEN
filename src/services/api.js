import axios from 'axios';

// Mock API base URL (replace with real endpoint)
const API_BASE = import.meta.env.VITE_API_URL || 'https://api.citymorgue-mock.com';

const api = axios.create({
    baseURL: API_BASE,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            // Handle unauthorized - clear auth
            localStorage.removeItem('authToken');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Track data fetcher with caching
export const fetchTracks = async (albumFilter = null) => {
    try {
        const params = albumFilter ? { album: albumFilter } : {};
        const response = await api.get('/tracks', { params });
        return response.data.tracks;
    } catch (error) {
        // Fallback to mock data if API fails
        console.warn('API fetch failed, using mock data:', error);
        return getMockTracks(albumFilter);
    }
};

// Product fetcher with infinite scroll support
export const fetchProducts = async ({ pageParam = 1, category = null }) => {
    try {
        const params = { page: pageParam, limit: 12 };
        if (category) params.category = category;

        const response = await api.get('/products', { params });
        return {
            items: response.data.products,
            nextPage: response.data.hasNextPage ? pageParam + 1 : undefined,
            total: response.data.total
        };
    } catch (error) {
        console.error('Failed to fetch products:', error);
        throw error;
    }
};

// Concert data
export const fetchConcerts = async () => {
    try {
        const response = await api.get('/concerts');
        return response.data.concerts;
    } catch (error) {
        return getMockConcerts();
    }
};

// Order submission
export const submitOrder = async (orderData) => {
    try {
        const response = await api.post('/orders', orderData);
        return response.data;
    } catch (error) {
        console.error('Order submission failed:', error);
        throw error;
    }
};

// Mock data fallbacks
const getMockTracks = (albumFilter) => {
    const tracks = [
        {
            id: 'shinners13',
            name: 'SHINNERS 13',
            album: 'City Morgue Vol 1: Hell or High Water',
            duration: 183,
            audioUrl: '/audio/shinners13.mp3',
            meaning: 'A raw expression of street life and rebellion',
            releaseDate: '2017-06-28',
            plays: 15000000
        },
        {
            id: 'neckbrace',
            name: 'NECK BRACE',
            album: 'City Morgue Vol 1: Hell or High Water',
            duration: 156,
            audioUrl: '/audio/neckbrace.mp3',
            meaning: 'Aggressive energy about overcoming obstacles',
            releaseDate: '2018-10-12',
            plays: 8500000
        },
        {
            id: 'whatsmyname',
            name: "WHAT'S MY NAME",
            album: 'City Morgue Vol 3: Bottom of the Barrel',
            duration: 172,
            audioUrl: '/audio/whatsmyname.mp3',
            meaning: 'Identity and legacy in the trap metal scene',
            releaseDate: '2021-09-28',
            plays: 5200000
        },
        {
            id: 'skullandbones',
            name: 'Skull & Bones 322',
            album: 'My Bloody America',
            duration: 195,
            audioUrl: '/audio/skullandbones.mp3',
            meaning: 'Symbolism of mortality and brotherhood',
            releaseDate: '2023-04-28',
            plays: 3100000
        }
    ];

    return albumFilter
        ? tracks.filter(t => t.album.includes(albumFilter))
        : tracks;
};

const getMockConcerts = () => [
    {
        id: 'tour2024-1',
        artist: 'City Morgue',
        venue: 'The Fillmore',
        city: 'San Francisco, CA',
        date: '2024-03-15',
        time: '20:00',
        type: 'joint',
        ticketsAvailable: true
    },
    {
        id: 'solo-zilla-1',
        artist: 'ZillaKami',
        venue: 'Brooklyn Steel',
        city: 'Brooklyn, NY',
        date: '2024-04-22',
        time: '21:00',
        type: 'solo',
        ticketsAvailable: true
    }
];

export default api;