import React, { useState, useEffect, useMemo } from 'react';
import { movies } from '../data/movies';
import MovieCard from './MovieCard';
import { LogOut, User, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../utils/localStorage';

const Dashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();
    const user = getCurrentUser();

    // Select a random movie for the hero section, ensuring it changes only on reload
    const heroMovie = useMemo(() => movies[Math.floor(Math.random() * movies.length)], []);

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

    const filteredMovies = useMemo(() => {
        return movies.filter(movie =>
            movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    const categorizedMovies = useMemo(() => {
        return {
            trending: filteredMovies.slice(0, 5),
            action: filteredMovies.filter(m => m.genre === 'Action'),
            scifi: filteredMovies.filter(m => m.genre === 'Sci-Fi'),
            drama: filteredMovies.filter(m => m.genre === 'Drama'),
            thriller: filteredMovies.filter(m => m.genre === 'Thriller')
        };
    }, [filteredMovies]);

    return (
        <div className="dashboard-container">
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="nav-brand">MovieMate</div>

                <div className="nav-actions">
                    <div className="search-bar" style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.5)', padding: '5px 10px', borderRadius: '4px', border: '1px solid #333' }}>
                        <Search size={18} color="#ccc" />
                        <input
                            type="text"
                            placeholder="Titles, people, genres"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ background: 'transparent', border: 'none', color: 'white', marginLeft: '8px', outline: 'none', width: '200px' }}
                        />
                    </div>
                    <span onClick={() => navigate('/profile')} className="nav-link">My Booking</span>
                    <div className="nav-link" onClick={() => navigate('/profile')} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <User size={20} />
                        <span style={{ fontSize: '0.9rem' }}>{user?.name}</span>
                    </div>
                    <button onClick={handleLogout} className="logout-btn">
                        <LogOut size={18} />
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            {!searchTerm && (
                <header className="hero-section">
                    <img src={heroMovie.poster} alt={heroMovie.title} className="hero-bg" />
                    <div className="hero-content">
                        <h1 className="hero-title">{heroMovie.title}</h1>
                        <p className="hero-desc">{heroMovie.description}</p>
                        <div className="hero-buttons">
                            <button className="btn btn-primary" onClick={() => navigate(`/cinema/${heroMovie.id}`)}>
                                Play
                            </button>
                            <button className="btn btn-secondary" onClick={() => navigate(`/cinema/${heroMovie.id}`)}>
                                More Info
                            </button>
                        </div>
                    </div>
                </header>
            )}

            <main className="container-fluid" style={{ marginTop: searchTerm ? '100px' : '-100px', position: 'relative', zIndex: 10 }}>

                {filteredMovies.length > 0 ? (
                    <div className="content-rows">
                        {categorizedMovies.trending.length > 0 && (
                            <>
                                <div className="row-header">Trending Now</div>
                                <div className="movie-row">
                                    {categorizedMovies.trending.map(movie => (
                                        <MovieCard key={movie.id} movie={movie} />
                                    ))}
                                </div>
                            </>
                        )}

                        {categorizedMovies.action.length > 0 && (
                            <>
                                <div className="row-header">Action Movies</div>
                                <div className="movie-row">
                                    {categorizedMovies.action.map(movie => (
                                        <MovieCard key={movie.id} movie={movie} />
                                    ))}
                                </div>
                            </>
                        )}

                        {categorizedMovies.scifi.length > 0 && (
                            <>
                                <div className="row-header">Sci-Fi & Fantasy</div>
                                <div className="movie-row">
                                    {categorizedMovies.scifi.map(movie => (
                                        <MovieCard key={movie.id} movie={movie} />
                                    ))}
                                </div>
                            </>
                        )}
                        {categorizedMovies.drama.length > 0 && (
                            <>
                                <div className="row-header">Drama</div>
                                <div className="movie-row">
                                    {categorizedMovies.drama.map(movie => (
                                        <MovieCard key={movie.id} movie={movie} />
                                    ))}
                                </div>
                            </>
                        )}
                        {categorizedMovies.thriller.length > 0 && (
                            <>
                                <div className="row-header">Thriller Movies</div>
                                <div className="movie-row">
                                    {categorizedMovies.thriller.map(movie => (
                                        <MovieCard key={movie.id} movie={movie} />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="empty-results" style={{ textAlign: 'center', marginTop: '5rem' }}>
                        <h3>No movies found matching "{searchTerm}"</h3>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
