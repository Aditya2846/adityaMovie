import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, cinemaHalls, showTimings } from '../data/movies';
import { ChevronLeft, Clock, CalendarCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { saveBooking, getCurrentUser } from '../utils/localStorage';

const ShowTime = () => {
    const { movieId, hallId } = useParams();
    const navigate = useNavigate();
    const [selectedTime, setSelectedTime] = useState('');

    const movie = movies.find(m => m.id === parseInt(movieId));
    const hall = cinemaHalls.find(h => h.id === parseInt(hallId));
    const user = getCurrentUser();

    if (!movie || !hall) return <div>Invalid selection</div>;

    const handleBooking = () => {
        if (!selectedTime) return;

        const booking = {
            id: Date.now(),
            user: user.name,
            movie: movie.title,
            city: movie.city,
            cinema: hall.name,
            date: new Date().toLocaleDateString(),
            time: selectedTime,
        };

        saveBooking(booking);
        navigate('/success');
    };

    return (
        <div className="booking-page">
            <header className="booking-header">
                <button onClick={() => navigate(`/cinema/${movieId}`)} className="back-btn">
                    <ChevronLeft size={24} />
                </button>
                <div className="header-info">
                    <h1>Select Show Time</h1>
                    <p>{movie.title} • {hall.name}</p>
                </div>
            </header>

            <main className="time-selection">
                <div className="date-badge">
                    <CalendarCheck size={18} />
                    <span>Today, {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</span>
                    <span className="default-pill">Default</span>
                </div>

                <div className="timings-grid">
                    {showTimings.map((time, index) => (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`time-pill ${selectedTime === time ? 'selected' : ''}`}
                        >
                            <Clock size={16} />
                            {time}
                        </motion.button>
                    ))}
                </div>

                <footer className="booking-footer">
                    <button
                        disabled={!selectedTime}
                        onClick={handleBooking}
                        className="confirm-btn"
                    >
                        Confirm Booking
                    </button>
                </footer>
            </main>
        </div>
    );
};

export default ShowTime;
