const { sendError } = require('../utils/responseHelper');

/**
 * Global Error Handling Middleware
 * Catches all errors thrown in the application and returns meaningful responses
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Log error in development
  if (process.env.NODE_ENV === 'development') {
    console.error('❌ Error:', err);
  }

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    const errors = Object.values(err.errors).map((e) => e.message);
    message = 'Validation failed';
    return sendError(res, statusCode, message, errors);
  }

  // Mongoose Duplicate Key Error (e.g., double booking)
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue).join(', ');
    message = `Slot already booked. Duplicate value for: ${field}`;
    return sendError(res, statusCode, message);
  }

  // Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
    return sendError(res, statusCode, message);
  }

  // Express Validator Error
  if (err.name === 'ValidationErrors') {
    statusCode = 400;
    return sendError(res, statusCode, message, err.errors);
  }

  return sendError(res, statusCode, message);
};

module.exports = errorHandler;
