const { validationResult } = require('express-validator');
const { sendError } = require('../utils/responseHelper');

/**
 * Validation Middleware
 * Runs after express-validator checks and returns errors if any exist
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));
    return sendError(res, 400, 'Validation failed', errorMessages);
  }
  next();
};

module.exports = validate;
