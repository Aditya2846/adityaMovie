import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, cinemaHalls } from '../data/movies';
import { MapPin, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const CinemaList = () => {
    const { movieId } = useParams();
    const navigate = useNavigate();
    const movie = movies.find(m => m.id === parseInt(movieId));

    if (!movie) return <div>Movie not found</div>;

    // Filter cinema halls by the movie's city
    const filteredHalls = cinemaHalls.filter(hall => hall.city === movie.city);

    return (
        <div className="booking-page">
            <header className="booking-header">
                <button onClick={() => navigate('/dashboard')} className="back-btn">
                    <ChevronLeft size={24} />
                </button>
                <div className="header-info">
                    <h1>Select a Cinema</h1>
                    <p>{movie.title} • {movie.city}</p>
                </div>
            </header>

            <main className="cinema-container">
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
                            <h3>{hall.name}</h3>
                            <p><MapPin size={16} /> {hall.location}</p>
                        </div>
                        <div className="arrow">
                            <ChevronLeft size={20} className="rotate-180" style={{ transform: 'rotate(180deg)' }} />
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
