import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const MovieCard = ({ movie }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            className="movie-card"
            onClick={() => navigate(`/cinema/${movie.id}`)}
            whileHover={{ scale: 1.1, zIndex: 10 }}
            transition={{ duration: 0.3 }}
        >
            <div className="poster-container">
                <img src={movie.poster} alt={movie.title} />
            </div>
            {/* Optional: Add a hover overlay with details if needed, for now keeping it clean image-only like Netflix thumbnails */}
        </motion.div>
    );
};

export default MovieCard;
