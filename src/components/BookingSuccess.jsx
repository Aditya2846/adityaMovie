import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Home, Ticket } from 'lucide-react';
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
                <CheckCircle size={80} className="success-icon" />
                <h1>Booking Successful!</h1>
                <p>Your ticket has been successfully booked.</p>

                <div className="ticket-details">
                    <div className="detail-item">
                        <span className="label">Movie</span>
                        <span className="value">{lastBooking?.movie}</span>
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
                    <div className="detail-row">
                        <div className="detail-item">
                            <span className="label">Date</span>
                            <span className="value">{lastBooking?.date}</span>
                        </div>
                        <div className="detail-item text-right">
                            <span className="label">Time</span>
                            <span className="value">{lastBooking?.time}</span>
                        </div>
                    </div>
                </div>

                <div className="success-actions" style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                    <button onClick={() => navigate('/profile')} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                        <Ticket size={18} /> View My Ticket
                    </button>
                    <button onClick={() => navigate('/dashboard')} className="home-btn">
                        <Home size={18} /> Back to Home
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default BookingSuccess;
