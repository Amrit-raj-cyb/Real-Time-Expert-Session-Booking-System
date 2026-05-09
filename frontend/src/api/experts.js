import axiosInstance from './axiosInstance';

/**
 * Fetch all experts with optional pagination, search, and filter
 * @param {Object} params - Query parameters { page, limit, search, category }
 */
export const fetchExperts = async (params = {}) => {
  const response = await axiosInstance.get('/experts', { params });
  return response.data;
};

/**
 * Fetch a single expert by ID including slot availability
 * @param {string} id - Expert MongoDB ObjectId
 */
export const fetchExpertById = async (id) => {
  const response = await axiosInstance.get(`/experts/${id}`);
  return response.data;
};
