const express = require('express');
const router = express.Router();
const {
  createBooking,
  updateBookingStatus,
  getBookingsByEmail,
} = require('../controllers/bookingController');
const {
  createBookingValidation,
  updateBookingStatusValidation,
  getBookingsByEmailValidation,
} = require('../validations/bookingValidation');
const validate = require('../middleware/validate');

/**
 * Booking Routes
 * POST   /bookings              — Create a new booking
 * PATCH  /bookings/:id/status  — Update booking status
 * GET    /bookings?email=       — Get bookings by user email
 */
router.post('/', createBookingValidation, validate, createBooking);
router.patch('/:id/status', updateBookingStatusValidation, validate, updateBookingStatus);
router.get('/', getBookingsByEmailValidation, validate, getBookingsByEmail);

module.exports = router;
