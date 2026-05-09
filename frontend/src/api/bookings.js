import axiosInstance from './axiosInstance';

/**
 * Create a new booking
 * @param {Object} bookingData - Booking form payload
 */
export const createBooking = async (bookingData) => {
  const response = await axiosInstance.post('/bookings', bookingData);
  return response.data;
};

/**
 * Get bookings for a user by email
 * @param {string} email - User email
 */
export const fetchBookingsByEmail = async (email) => {
  const response = await axiosInstance.get('/bookings', { params: { email } });
  return response.data;
};

/**
 * Update booking status
 * @param {string} id - Booking ID
 * @param {string} status - New status (Pending | Confirmed | Completed)
 */
export const updateBookingStatus = async (id, status) => {
  const response = await axiosInstance.patch(`/bookings/${id}/status`, { status });
  return response.data;
};
