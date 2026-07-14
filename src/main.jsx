import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './styles/globals.css';

// Error boundary for graceful error handling
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('App crashed:', error, errorInfo);
        // Could log to error reporting service here
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#000',
                    color: '#fff',
                    textAlign: 'center',
                    padding: '2rem'
                }}>
                    <div>
                        <h1 style={{ color: '#ff0000', fontSize: '3rem', marginBottom: '1rem' }}>
                            ⚠️ SYSTEM FAILURE
                        </h1>
                        <p style={{ color: '#aaa', marginBottom: '2rem' }}>
                            The morgue encountered an error. Try refreshing or check back later.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            style={{
                                padding: '1rem 2rem',
                                background: '#8b0000',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontSize: '1rem'
                            }}
                        >
                            🔁 Reload
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <ErrorBoundary>
            <App />
        </ErrorBoundary>
    </React.StrictMode>
);