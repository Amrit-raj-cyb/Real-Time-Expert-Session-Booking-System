/**
 * Format a date string (YYYY-MM-DD) to a readable format
 * @param {string} dateStr - Date string in YYYY-MM-DD format
 * @returns {string} Formatted date (e.g. "May 12, 2026")
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Format a date string to a short format
 * @param {string} dateStr - Date string in YYYY-MM-DD format
 * @returns {string} Short formatted date (e.g. "May 12")
 */
export const formatDateShort = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

/**
 * Generate star rating display
 * @param {number} rating - Rating value (1-5)
 * @returns {{ filled: number, empty: number }}
 */
export const getRatingStars = (rating) => {
  const filled = Math.round(rating);
  return { filled, empty: 5 - filled };
};

/**
 * Truncate text to a max length with ellipsis
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export const truncate = (text, maxLength = 120) => {
  if (!text) return '';
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};

/**
 * Get CSS class for booking status badge
 * @param {string} status
 * @returns {string}
 */
export const getStatusClass = (status) => {
  switch (status) {
    case 'Confirmed': return 'status-confirmed';
    case 'Completed': return 'status-completed';
    default: return 'status-pending';
  }
};

/**
 * Category color mapping
 */
export const CATEGORY_COLORS = {
  Fitness: 'badge-emerald',
  Nutrition: 'badge-emerald',
  'Mental Health': 'badge-indigo',
  Career: 'badge-indigo',
  Finance: 'badge-amber',
  Technology: 'badge-indigo',
  Legal: 'badge-amber',
  Medical: 'badge-rose',
  Education: 'badge-indigo',
  Business: 'badge-amber',
};

export const CATEGORIES = [
  'Fitness',
  'Nutrition',
  'Mental Health',
  'Career',
  'Finance',
  'Technology',
  'Legal',
  'Medical',
  'Education',
  'Business',
];
