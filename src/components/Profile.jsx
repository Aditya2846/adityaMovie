import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, getUserBookings, logoutUser, deleteBooking } from '../utils/localStorage';
import { ArrowLeft, LogOut, Ticket, Calendar, Clock, MapPin, Trash2, User } from 'lucide-react';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        loadData();
    }, [navigate]);

    const loadData = () => {
        const currentUser = getCurrentUser();
        if (!currentUser) {
            navigate('/login');
            return;
        }
        setUser(currentUser);
        setBookings(getUserBookings().reverse()); // Show newest first
    };

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this ticket?')) {
            deleteBooking(id);
            loadData();
        }
    };

    if (!user) return null;

    return (
        <div className="container-padded">
            <nav className="navbar" style={{ background: 'transparent', position: 'relative', padding: '1.5rem 0' }}>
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

            <header className="profile-header" style={{ marginTop: '2rem', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-color), #333)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold' }}>
                    {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{user.name}</h1>
                    <p style={{ color: '#999', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <User size={16} /> {user.email}
                    </p>
                </div>
            </header>

            <section>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <h2 className="section-title" style={{ margin: 0 }}>My Tickets</h2>
                    <span style={{ background: '#333', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem' }}>{bookings.length}</span>
                </div>

                {bookings.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '6rem 2rem', color: '#666', border: '1px dashed #333', borderRadius: '12px' }}>
                        <Ticket size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                        <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>No bookings found yet.</p>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/dashboard')}
                        >
                            Browse Movies
                        </button>
                    </div>
                ) : (
                    <div className="profile-grid">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="ticket-card" style={{ position: 'relative' }}>
                                <div className="ticket-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div style={{ maxWidth: '85%' }}>
                                        <h3 style={{ fontSize: '1.2rem', lineHeight: '1.3' }}>{booking.movie}</h3>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(booking.id)}
                                        title="Cancel Booking"
                                        style={{ background: 'rgba(0,0,0,0.2)', border: 'none', color: 'white', cursor: 'pointer', padding: '6px', borderRadius: '4px', transition: 'background 0.2s' }}
                                        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,0,0,0.5)'}
                                        onMouseOut={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.2)'}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                                <div className="ticket-body">
                                    <div className="ticket-row">
                                        <span className="label"><Calendar size={14} style={{ marginRight: '5px', verticalAlign: 'text-bottom' }} /> Date</span>
                                        <span style={{ color: 'white' }}>{booking.date}</span>
                                    </div>
                                    <div className="ticket-row">
                                        <span className="label"><Clock size={14} style={{ marginRight: '5px', verticalAlign: 'text-bottom' }} /> Time</span>
                                        <span style={{ color: 'white', fontWeight: 'bold', color: 'var(--primary-color)' }}>{booking.time}</span>
                                    </div>
                                    <div className="ticket-row" style={{ alignItems: 'flex-start' }}>
                                        <span className="label"><MapPin size={14} style={{ marginRight: '5px', verticalAlign: 'text-bottom' }} /> Cinema</span>
                                        <span style={{ textAlign: 'right', fontSize: '0.9rem', color: '#ddd' }}>{booking.cinema}<br /><span style={{ color: '#777', fontSize: '0.8rem' }}>{booking.city}</span></span>
                                    </div>
                                    <div className="ticket-row" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed #444' }}>
                                        <span className="label">ID</span>
                                        <span style={{ fontFamily: 'monospace', letterSpacing: '1px', background: '#111', padding: '2px 6px', borderRadius: '4px' }}>#{booking.id.toString().slice(-6)}</span>
                                    </div>
                                </div>
                                {/* Perforated edge effect */}
                                <div style={{ position: 'absolute', top: '56px', left: '-10px', width: '20px', height: '20px', background: 'var(--background-dark)', borderRadius: '50%' }}></div>
                                <div style={{ position: 'absolute', top: '56px', right: '-10px', width: '20px', height: '20px', background: 'var(--background-dark)', borderRadius: '50%' }}></div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Profile;
