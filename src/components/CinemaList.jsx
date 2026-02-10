import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, cinemaHalls } from '../data/movies';
import { MapPin, ChevronLeft, Star, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const CinemaList = () => {
    const { movieId } = useParams();
    const navigate = useNavigate();
    const movie = movies.find(m => m.id === parseInt(movieId));

    if (!movie) return <div className="container-padded">Movie not found</div>;

    // Filter cinema halls by the movie's city
    const filteredHalls = cinemaHalls.filter(hall => hall.city === movie.city);

    return (
        <div className="booking-page">
            <header className="booking-header">
                <button onClick={() => navigate('/dashboard')} className="back-btn">
                    <ChevronLeft size={24} />
                </button>
                <div className="header-info">
                    <h1>{movie.title}</h1>
                    <p style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <span>{movie.year}</span>
                        <span style={{ border: '1px solid #666', padding: '0 4px', fontSize: '0.8rem', borderRadius: '2px' }}>{movie.rating}</span>
                        <span>{movie.language}</span>
                    </p>
                </div>
            </header>

            {/* Movie Banner within Booking Flow */}
            <div className="container-padded" style={{ paddingBottom: '0' }}>
                <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', background: 'var(--background-card)', padding: '2rem', borderRadius: '8px' }}>
                    <img src={movie.poster} alt={movie.title} style={{ width: '150px', borderRadius: '4px', objectFit: 'cover' }} />
                    <div>
                        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{movie.title}</h2>
                        <p style={{ color: '#aaa', marginBottom: '1rem', maxWidth: '600px' }}>{movie.description}</p>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: '#ccc' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Star size={16} fill="gold" color="gold" /> {movie.rating}/10</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Calendar size={16} /> {movie.year}</span>
                        </div>
                    </div>
                </div>
                <h3 className="section-title" style={{ marginBottom: '1.5rem', borderLeft: '4px solid var(--primary-color)', paddingLeft: '1rem' }}>Select a Cinema in {movie.city}</h3>
            </div>

            <main className="cinema-container" style={{ marginTop: '0' }}>
                {filteredHalls.map((hall, index) => (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        key={hall.id}
                        className="cinema-card"
                        onClick={() => navigate(`/checkout/${movieId}/${hall.id}`)}
                    >
                        <div className="cinema-details">
                            <h3 style={{ color: 'white' }}>{hall.name}</h3>
                            <p><MapPin size={16} color="var(--primary-color)" /> {hall.location}</p>
                        </div>
                        <div className="arrow">
                            <ChevronLeft size={20} style={{ transform: 'rotate(180deg)' }} />
                        </div>
                    </motion.div>
                ))}
                {filteredHalls.length === 0 && (
                    <p className="no-halls">No cinema halls available for this city.</p>
                )}
            </main>
        </div>
    );
};

export default CinemaList;
