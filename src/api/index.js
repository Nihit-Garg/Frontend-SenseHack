import axios from 'axios';

// Get API base URL from environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Get safety heatmap data
 * Returns all segments with computed safety scores
 */
export const getHeatmap = async () => {
  try {
    const response = await api.get('/safety/heatmap');
    return response.data;
  } catch (error) {
    console.error('Error fetching heatmap:', error);
    throw error;
  }
};

/**
 * Get route recommendations
 * @param {string} origin - Route identifier (e.g., 'vit-cmc')
 * @param {string} mode - Route preference ('safest' or 'fastest')
 */
export const getRoute = async (origin, mode = 'safest') => {
  try {
    const response = await api.get('/routes', {
      params: { origin, mode },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching route:', error);
    throw error;
  }
};

/**
 * Create a new incident report
 * @param {Object} reportData - Incident report data
 * @param {string} reportData.segmentId - UUID of the segment
 * @param {string} reportData.category - Incident category
 * @param {number} reportData.severity - Severity level (1-5)
 * @param {string} reportData.description - Optional description
 */
export const createReport = async (reportData) => {
  try {
    const response = await api.post('/reports', reportData);
    return response.data;
  } catch (error) {
    console.error('Error creating report:', error);
    throw error;
  }
};

/**
 * Get recent incident reports
 * @param {number} limit - Number of reports to fetch (default: 20)
 */
export const getRecentReports = async (limit = 20) => {
  try {
    const response = await api.get('/reports/recent', {
      params: { limit },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching recent reports:', error);
    throw error;
  }
};

/**
 * Health check - verify API is running
 */
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Error checking API health:', error);
    throw error;
  }
};

export default api;
