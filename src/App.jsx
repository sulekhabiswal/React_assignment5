import React, { Suspense } from 'react';
import UserGallery from './components/UserGallery';

// Simple Error Boundary component
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="error-container">
                    <h2>Oops! Something went wrong.</h2>
                    <p>{this.state.error.message}</p>
                    <button onClick={() => window.location.reload()} style={{
                        marginTop: '1rem',
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        border: 'none',
                        background: '#ef4444',
                        color: 'white',
                        cursor: 'pointer'
                    }}>
                        Retry
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

const Loading = () => (
    <div className="loading-container">
        <div className="spinner"></div>
        <p>Discovering team members...</p>
    </div>
);

function App() {
    return (
        <div className="container">
            <header className="header">
                <h1>User Card Gallery</h1>
                <p>A showcase of our world-class professionals using React 19's `use()` hook.</p>
            </header>

            <ErrorBoundary>
                <Suspense fallback={<Loading />}>
                    <UserGallery />
                </Suspense>
            </ErrorBoundary>
        </div>
    );
}

export default App;
