const Booking = require('../models/Booking');
const Expert = require('../models/Expert');
const { sendSuccess, sendError } = require('../utils/responseHelper');

/**
 * @desc    Create a new booking
 * @route   POST /bookings
 * @access  Public
 */
const createBooking = async (req, res, next) => {
  try {
    const { expertId, name, email, phone, date, timeSlot, notes } = req.body;

    // Verify the expert exists
    const expert = await Expert.findById(expertId);
    if (!expert) {
      return sendError(res, 404, 'Expert not found');
    }

    // Verify the requested slot is in the expert's available slots
    const slotGroup = expert.availableSlots.find((s) => s.date === date);
    if (!slotGroup || !slotGroup.timeSlots.includes(timeSlot)) {
      return sendError(res, 400, 'The selected time slot is not available for this expert');
    }

    // Attempt to create booking — MongoDB unique index will catch race conditions
    const booking = await Booking.create({
      expertId,
      name,
      email,
      phone,
      date,
      timeSlot,
      notes: notes || '',
    });

    return sendSuccess(res, 201, 'Booking confirmed', booking);
  } catch (error) {
    // Handle MongoDB duplicate key error (race condition / double booking)
    if (error.code === 11000) {
      return sendError(
        res,
        409,
        'Slot already booked. Please select a different time slot.'
      );
    }
    next(error);
  }
};

/**
 * @desc    Update booking status
 * @route   PATCH /bookings/:id/status
 * @access  Public (in production, this would be admin-only)
 */
const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return sendError(res, 404, 'Booking not found');
    }

    return sendSuccess(res, 200, `Booking status updated to ${status}`, booking);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all bookings for a user by email
 * @route   GET /bookings?email=
 * @access  Public
 */
const getBookingsByEmail = async (req, res, next) => {
  try {
    const { email } = req.query;

    const bookings = await Booking.find({ email: email.toLowerCase() })
      .populate('expertId', 'name category profileImage')
      .sort({ createdAt: -1 })
      .select('-__v');

    if (bookings.length === 0) {
      return sendSuccess(res, 200, 'No bookings found for this email', []);
    }

    return sendSuccess(res, 200, 'Bookings fetched successfully', bookings);
  } catch (error) {
    next(error);
  }
};

module.exports = { createBooking, updateBookingStatus, getBookingsByEmail };
