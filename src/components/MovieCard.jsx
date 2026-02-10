import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const MovieCard = ({ movie }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            className="movie-card"
            onClick={() => navigate(`/cinema/${movie.id}`)}
            whileHover={{ scale: 1.05, zIndex: 10 }}
            transition={{ duration: 0.3 }}
        >
            <div className="poster-container">
                <img src={movie.poster} alt={movie.title} />
                <div className="overlay" style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)',
                    opacity: 0,
                    transition: 'opacity 0.3s',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '1rem'
                }}>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>{movie.title}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', color: '#ccc' }}>
                        <Star size={12} fill="gold" color="gold" /> {movie.rating}
                    </div>
                </div>
            </div>
            <style jsx>{`
                .movie-card:hover .overlay {
                    opacity: 1;
                }
            `}</style>
        </motion.div>
    );
};

export default MovieCard;
