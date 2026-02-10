import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, cinemaHalls, showTimings } from '../data/movies';
import { ChevronLeft, Clock, CalendarCheck, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { saveBooking, getCurrentUser } from '../utils/localStorage';

const ShowTime = () => {
    const { movieId, hallId } = useParams();
    const navigate = useNavigate();
    const [selectedTime, setSelectedTime] = useState('');

    const movie = movies.find(m => m.id === parseInt(movieId));
    const hall = cinemaHalls.find(h => h.id === parseInt(hallId));
    const user = getCurrentUser();

    if (!movie || !hall) return <div className="container-padded">Invalid selection</div>;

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
                    <h1>Select Time</h1>
                    <p>{movie.title} • {hall.name}</p>
                </div>
            </header>

            <main className="time-selection">
                {/* Movie & Cinema Summary */}
                <div style={{ background: 'var(--background-card)', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <img src={movie.poster} alt={movie.title} style={{ width: '80px', borderRadius: '4px' }} />
                    <div>
                        <h3 style={{ marginBottom: '0.5rem' }}>{movie.title}</h3>
                        <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ccc', fontSize: '0.9rem' }}>
                            <MapPin size={14} /> {hall.name}, {hall.location}
                        </p>
                        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#888' }}>{movie.language} • {movie.genre}</p>
                    </div>
                </div>

                <div className="date-badge">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <CalendarCheck size={18} color="var(--primary-color)" />
                        <span>Today, {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</span>
                    </div>
                </div>

                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Available Slots</h3>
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
                    <div style={{ width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {selectedTime && (
                            <div style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#ccc' }}>
                                Booking for <span style={{ color: 'white', fontWeight: 'bold' }}>{selectedTime}</span>
                            </div>
                        )}
                        <button
                            disabled={!selectedTime}
                            onClick={handleBooking}
                            className="confirm-btn"
                        >
                            Confirm Booking
                        </button>
                    </div>
                </footer>
            </main>
        </div>
    );
};

export default ShowTime;
