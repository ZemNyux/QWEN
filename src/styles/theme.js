export const theme = {
    colors: {
        // Primary
        primary: '#ff0000',
        primaryDark: '#8b0000',
        primaryLight: '#cc0000',

        // Background
        bgDark: '#0a0a0a',
        bgDarker: '#000000',
        bgCard: '#1a0000',
        bgCardHover: '#2a0000',

        // Text
        text: '#ffffff',
        textDim: '#aaaaaa',
        textMuted: '#666666',

        // Borders
        border: '#8b0000',
        borderLight: '#330000',

        // Status
        success: '#00ff00',
        warning: '#ffaa00',
        error: '#ff0000',
        info: '#00aaff'
    },

    fonts: {
        primary: "'Courier New', monospace",
        display: "'Impact', 'Arial Black', sans-serif",
        body: "'Courier New', monospace"
    },

    fontSizes: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
        '5xl': '3rem'
    },

    spacing: {
        0: '0',
        1: '0.25rem',
        2: '0.5rem',
        3: '0.75rem',
        4: '1rem',
        5: '1.25rem',
        6: '1.5rem',
        8: '2rem',
        10: '2.5rem',
        12: '3rem',
        16: '4rem',
        20: '5rem'
    },

    borderRadius: {
        none: '0',
        sm: '4px',
        DEFAULT: '8px',
        lg: '12px',
        xl: '16px',
        full: '9999px'
    },

    shadows: {
        none: 'none',
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        glow: '0 0 20px rgba(255, 0, 0, 0.5)',
        glowStrong: '0 0 30px rgba(255, 0, 0, 0.7)'
    },

    transitions: {
        fast: '0.2s ease',
        normal: '0.3s ease',
        slow: '0.5s ease'
    },

    zIndex: {
        hide: -1,
        base: 0,
        dropdown: 100,
        sticky: 200,
        fixed: 300,
        modal: 400,
        popover: 500,
        skipLink: 600,
        toast: 700,
        tooltip: 800
    },

    breakpoints: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px'
    }
};

export default theme;