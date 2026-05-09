const Expert = require('../models/Expert');
const Booking = require('../models/Booking');
const { sendSuccess, sendError, sendPaginated } = require('../utils/responseHelper');

/**
 * @desc    Get all experts with pagination, search, and category filter
 * @route   GET /experts
 * @access  Public
 */
const getExperts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const category = req.query.category || '';

    // Build filter query
    const query = {};

    // Search by name (case-insensitive regex)
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    // Filter by category
    if (category) {
      query.category = { $regex: `^${category}$`, $options: 'i' };
    }

    const skip = (page - 1) * limit;
    const totalCount = await Expert.countDocuments(query);
    const totalPages = Math.ceil(totalCount / limit);

    const experts = await Expert.find(query)
      .select('-__v')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    return sendPaginated(res, experts, totalCount, page, totalPages, 'Experts fetched successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single expert by ID with booked slots derived from bookings
 * @route   GET /experts/:id
 * @access  Public
 */
const getExpertById = async (req, res, next) => {
  try {
    const expert = await Expert.findById(req.params.id).select('-__v');

    if (!expert) {
      return sendError(res, 404, 'Expert not found');
    }

    // Get all bookings for this expert to determine booked slots
    const bookings = await Booking.find({
      expertId: req.params.id,
      status: { $in: ['Pending', 'Confirmed'] },
    }).select('date timeSlot status -_id');

    // Build a map of booked slots keyed by date
    const bookedSlotsMap = {};
    bookings.forEach((booking) => {
      if (!bookedSlotsMap[booking.date]) {
        bookedSlotsMap[booking.date] = [];
      }
      bookedSlotsMap[booking.date].push(booking.timeSlot);
    });

    // Build available slots (excluding booked ones) still grouped by date
    const availableSlotsWithStatus = expert.availableSlots.map((slotGroup) => {
      const bookedForDate = bookedSlotsMap[slotGroup.date] || [];
      const slotsWithStatus = slotGroup.timeSlots.map((time) => ({
        time,
        isBooked: bookedForDate.includes(time),
      }));
      return {
        date: slotGroup.date,
        slots: slotsWithStatus,
      };
    });

    return sendSuccess(res, 200, 'Expert fetched successfully', {
      expert,
      availableSlotsWithStatus,
      bookedSlots: bookedSlotsMap,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getExperts, getExpertById };
