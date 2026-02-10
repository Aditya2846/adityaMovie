export const getUsers = () => JSON.parse(localStorage.getItem('registered_users') || '[]');

export const addUser = (user) => {
    const users = getUsers();
    users.push(user);
    localStorage.setItem('registered_users', JSON.stringify(users));
};

export const setCurrentUser = (user) => localStorage.setItem('current_user', JSON.stringify(user));
export const getCurrentUser = () => JSON.parse(localStorage.getItem('current_user'));
export const logoutUser = () => localStorage.removeItem('current_user');

export const saveBooking = (booking) => {
    const currentUser = getCurrentUser();
    if (!currentUser) return;

    const bookingWithUser = { ...booking, userId: currentUser.email, id: Date.now() };
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(bookingWithUser);
    localStorage.setItem('bookings', JSON.stringify(bookings));
};

export const getBookings = () => JSON.parse(localStorage.getItem('bookings') || '[]');

export const deleteBooking = (bookingId) => {
    const bookings = getBookings();
    const filteredBookings = bookings.filter(booking => booking.id !== bookingId);
    localStorage.setItem('bookings', JSON.stringify(filteredBookings));
};

export const getUserBookings = () => {
    const currentUser = getCurrentUser();
    if (!currentUser) return [];

    const allBookings = getBookings();
    return allBookings.filter(booking => booking.userId === currentUser.email);
};
