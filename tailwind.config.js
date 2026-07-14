/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                blood: {
                    DEFAULT: '#8b0000',
                    dark: '#5a0000',
                    bright: '#ff0000',
                    light: '#cc0000'
                },
                morgue: {
                    bg: '#0a0a0a',
                    darker: '#000000',
                    card: '#1a0000'
                }
            },
            animation: {
                'blood-drip': 'bloodDrip 3s linear infinite',
                'flicker': 'flicker 2s infinite',
                'shake': 'shake 0.5s ease-in-out',
                'pulse-glow': 'pulseGlow 2s ease-in-out infinite'
            },
            keyframes: {
                bloodDrip: {
                    '0%': { transform: 'translateY(-100%)', opacity: '0' },
                    '10%': { opacity: '1' },
                    '90%': { opacity: '1' },
                    '100%': { transform: 'translateY(100vh)', opacity: '0' }
                },
                flicker: {
                    '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': {
                        opacity: '1',
                        textShadow: '0 0 10px #ff0000'
                    },
                    '20%, 24%, 55%': {
                        opacity: '0.5',
                        textShadow: 'none'
                    }
                },
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 10px rgba(255, 0, 0, 0.5)' },
                    '50%': { boxShadow: '0 0 30px rgba(255, 0, 0, 0.9)' }
                }
            },
            fontFamily: {
                mono: ['Courier New', 'monospace'],
                display: ['Impact', 'Arial Black', 'sans-serif']
            }
        },
    },
    plugins: [],
}