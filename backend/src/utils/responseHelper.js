/**
 * Reusable API Response Helpers
 * Standardizes all API responses across the application
 */

/**
 * Send a success response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Success message
 * @param {*} data - Response payload
 */
const sendSuccess = (res, statusCode = 200, message = 'Success', data = null) => {
  const response = {
    success: true,
    message,
  };
  if (data !== null) {
    response.data = data;
  }
  return res.status(statusCode).json(response);
};

/**
 * Send an error response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Error message
 * @param {*} errors - Optional validation errors
 */
const sendError = (res, statusCode = 500, message = 'Something went wrong', errors = null) => {
  const response = {
    success: false,
    message,
  };
  if (errors !== null) {
    response.errors = errors;
  }
  return res.status(statusCode).json(response);
};

/**
 * Send a paginated success response
 * @param {Object} res - Express response object
 * @param {Array} data - Array of results
 * @param {number} totalCount - Total number of documents
 * @param {number} currentPage - Current page number
 * @param {number} totalPages - Total number of pages
 * @param {string} message - Success message
 */
const sendPaginated = (res, data, totalCount, currentPage, totalPages, message = 'Fetched successfully') => {
  return res.status(200).json({
    success: true,
    message,
    data,
    pagination: {
      totalCount,
      currentPage,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPrevPage: currentPage > 1,
    },
  });
};

module.exports = { sendSuccess, sendError, sendPaginated };
