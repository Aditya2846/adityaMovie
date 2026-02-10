import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, getUserBookings, logoutUser } from '../utils/localStorage';
import { ArrowLeft, LogOut, Ticket, Calendar, Clock, MapPin } from 'lucide-react';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        const currentUser = getCurrentUser();
        if (!currentUser) {
            navigate('/login');
            return;
        }
        setUser(currentUser);
        setBookings(getUserBookings().reverse()); // Show newest first
    }, [navigate]);

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <div className="container-padded">
            <nav className="navbar" style={{ background: 'var(--netflix-black)', position: 'static' }}>
                <div className="nav-brand" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
                    MovieMate
                </div>
                <div className="nav-actions">
                    <button onClick={() => navigate('/dashboard')} className="logout-btn">
                        <ArrowLeft size={18} /> Back to Dashboard
                    </button>
                    <button onClick={handleLogout} className="logout-btn">
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </nav>

            <header className="profile-header" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>My Profile</h1>
                <p style={{ color: '#999' }}>{user.name} ({user.email})</p>
            </header>

            <section>
                <h2 className="section-title">My Bookings</h2>
                {bookings.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
                        <Ticket size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                        <p>No bookings found. Go explore some movies!</p>
                        <button
                            className="btn btn-primary"
                            style={{ margin: '1rem auto' }}
                            onClick={() => navigate('/dashboard')}
                        >
                            Browse Movies
                        </button>
                    </div>
                ) : (
                    <div className="profile-grid">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="ticket-card">
                                <div className="ticket-header">
                                    {booking.movie}
                                </div>
                                <div className="ticket-body">
                                    <div className="ticket-row">
                                        <span className="label"><Calendar size={14} /> Date</span>
                                        <span>{booking.date}</span>
                                    </div>
                                    <div className="ticket-row">
                                        <span className="label"><Clock size={14} /> Time</span>
                                        <span>{booking.time}</span>
                                    </div>
                                    <div className="ticket-row">
                                        <span className="label"><MapPin size={14} /> Cinema</span>
                                        <span style={{ textAlign: 'right' }}>{booking.cinema}<br />{booking.city}</span>
                                    </div>
                                    <div className="ticket-row" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed #555' }}>
                                        <span className="label">Booking ID</span>
                                        <span style={{ fontFamily: 'monospace' }}>#{booking.id.toString().slice(-6)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Profile;
