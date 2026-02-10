import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Home, Ticket, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { getBookings } from '../utils/localStorage';

const BookingSuccess = () => {
    const navigate = useNavigate();
    const lastBooking = getBookings().pop();

    useEffect(() => {
        if (!lastBooking) navigate('/dashboard');
    }, [lastBooking, navigate]);

    return (
        <div className="success-container">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="success-card"
            >
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                    >
                        <CheckCircle size={80} className="success-icon" />
                    </motion.div>
                </div>

                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Booking Confirmed!</h1>
                <p style={{ color: '#ccc', marginBottom: '2rem' }}>Get ready for showtime.</p>

                <div className="ticket-details">
                    <div className="detail-item" style={{ textAlign: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #333', paddingBottom: '1rem' }}>
                        <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-color)' }}>{lastBooking?.movie}</h2>
                    </div>
                    <div className="detail-row">
                        <div className="detail-item">
                            <span className="label">Cinema</span>
                            <span className="value">{lastBooking?.cinema}</span>
                        </div>
                        <div className="detail-item text-right">
                            <span className="label">City</span>
                            <span className="value">{lastBooking?.city}</span>
                        </div>
                    </div>
                    <div className="detail-row" style={{ marginTop: '1rem' }}>
                        <div className="detail-item">
                            <span className="label">Date</span>
                            <span className="value">{lastBooking?.date}</span>
                        </div>
                        <div className="detail-item text-right">
                            <span className="label">Time</span>
                            <span className="value">{lastBooking?.time}</span>
                        </div>
                    </div>
                    <div className="detail-row" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed #444', alignItems: 'center' }}>
                        <div className="detail-item">
                            <span className="label">Booking ID</span>
                            <span className="value" style={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>#{lastBooking?.id.toString().slice(-6)}</span>
                        </div>
                        <div className="detail-item text-right">
                            <span className="label">Status</span>
                            <span className="value" style={{ color: 'var(--success-color)' }}>Confirmed</span>
                        </div>
                    </div>
                </div>

                <div className="success-actions" style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                    <button onClick={() => navigate('/profile')} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                        <Ticket size={18} /> View My Ticket
                    </button>
                    <button onClick={() => navigate('/dashboard')} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                        Find More Movies
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default BookingSuccess;
