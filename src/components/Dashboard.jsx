import React, { useState, useEffect } from 'react';
import { movies } from '../data/movies';
import MovieCard from './MovieCard';
import { Search, MapPin, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../utils/localStorage';

const Dashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();
    const user = getCurrentUser();

    // Random movie for Hero Section
    const heroMovie = movies[Math.floor(Math.random() * movies.length)];

    useEffect(() => {
        if (!user) navigate('/login');

        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [user, navigate]);

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    const filteredMovies = movies.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="dashboard-container">
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="nav-brand">MovieMate</div>
                <div className="nav-actions">
                    <span onClick={() => navigate('/profile')} className="nav-link">My Booking</span>
                    <span className="welcome-text" style={{ marginRight: '1rem' }}>Hi, {user?.name}</span>
                    <button onClick={handleLogout} className="logout-btn">
                        <LogOut size={18} />
                    </button>
                    <div className="nav-link" onClick={() => navigate('/profile')}>
                        <User size={24} />
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="hero-section">
                <img src={heroMovie.poster} alt={heroMovie.title} className="hero-bg" />
                <div className="hero-content">
                    <h1 className="hero-title">{heroMovie.title}</h1>
                    <p className="hero-desc">{heroMovie.description}</p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary" onClick={() => navigate(`/cinema/${heroMovie.id}`)}>
                            Book Now
                        </button>
                        <button className="btn btn-secondary">
                            More Info
                        </button>
                    </div>
                </div>
            </header>

            <main className="content-rows container-padded">
                <div className="row-header">Trending Now</div>
                <div className="movie-row">
                    {filteredMovies.map(movie => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>

                <div className="row-header">Action Movies</div>
                <div className="movie-row">
                    {/* Just duplicating for demo purposes since we have limited data */}
                    {[...movies].reverse().map(movie => (
                        <MovieCard key={`action-${movie.id}`} movie={movie} />
                    ))}
                </div>
                <div className="row-header">New Release</div>
                <div className="movie-row">
                    {/* Just duplicating for demo purposes since we have limited data */}
                    {[...movies].reverse().map(movie => (
                        <MovieCard key={`action-${movie.id}`} movie={movie} />
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
