const { body, query, param } = require('express-validator');

/**
 * Validation rules for booking creation
 */
const createBookingValidation = [
  body('expertId')
    .notEmpty()
    .withMessage('Expert ID is required')
    .isMongoId()
    .withMessage('Invalid Expert ID format'),

  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 100 })
    .withMessage('Name cannot exceed 100 characters')
    .trim(),

  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),

  body('phone')
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^[0-9]{10}$/)
    .withMessage('Phone number must be exactly 10 digits'),

  body('date')
    .notEmpty()
    .withMessage('Date is required')
    .matches(/^\d{4}-\d{2}-\d{2}$/)
    .withMessage('Date must be in YYYY-MM-DD format'),

  body('timeSlot')
    .notEmpty()
    .withMessage('Time slot is required'),

  body('notes')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters'),
];

/**
 * Validation rules for updating booking status
 */
const updateBookingStatusValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid Booking ID format'),

  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(['Pending', 'Confirmed', 'Completed'])
    .withMessage('Status must be one of: Pending, Confirmed, Completed'),
];

/**
 * Validation rules for getting bookings by email
 */
const getBookingsByEmailValidation = [
  query('email')
    .notEmpty()
    .withMessage('Email query parameter is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
];

module.exports = {
  createBookingValidation,
  updateBookingStatusValidation,
  getBookingsByEmailValidation,
};
