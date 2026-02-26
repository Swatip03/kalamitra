import axios from 'axios'

// ─── Base Configuration ────────────────────────────────────────────────────────

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// ─── Request Interceptor ───────────────────────────────────────────────────────
// Automatically attaches auth token to every request if present

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('kalamitra_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ─── Response Interceptor ──────────────────────────────────────────────────────
// Handles global errors like 401 Unauthorized

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('kalamitra_token')
      localStorage.removeItem('kalamitra_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ─── Auth APIs ─────────────────────────────────────────────────────────────────

export const authAPI = {
  /**
   * Register a new creator account
   * @param {{ name: string, email: string, password: string }} data
   */
  signup: (data) => api.post('/auth/signup', data),

  /**
   * Login with email and password
   * @param {{ email: string, password: string }} data
   */
  login: (data) => api.post('/auth/login', data),

  /**
   * Logout current session
   */
  logout: () => api.post('/auth/logout'),

  /**
   * Get current logged-in user profile
   */
  getProfile: () => api.get('/auth/profile'),
}

// ─── Product APIs ──────────────────────────────────────────────────────────────

export const productAPI = {
  /**
   * Get all products for the logged-in user
   */
  getAll: () => api.get('/products'),

  /**
   * Get a single product by ID
   * @param {string|number} id
   */
  getById: (id) => api.get(`/products/${id}`),

  /**
   * Delete a product by ID
   * @param {string|number} id
   */
  delete: (id) => api.delete(`/products/${id}`),
}

// ─── AI Listing Generation ─────────────────────────────────────────────────────

export const listingAPI = {
  /**
   * Generate an optimized product listing using AI
   * Sends multipart/form-data (includes image upload)
   *
   * @param {FormData} formData
   * Fields expected:
   *   - productName: string
   *   - description: string
   *   - price: number
   *   - category: string
   *   - image: File
   */
  generateListing: (formData) =>
    api.post('/generate-listing', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 60000, // longer timeout for AI generation
    }),
}

// ─── Investor Pitch Generation ─────────────────────────────────────────────────

export const pitchAPI = {
  /**
   * Generate an investor pitch based on creator profile & products
   *
   * @param {{
   *   businessName: string,
   *   creatorName: string,
   *   category: string,
   *   description: string,
   *   monthlyRevenue?: number,
   *   yearsActive?: number
   * }} data
   */
  generatePitch: (data) => api.post('/generate-pitch', data),
}

// ─── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Save auth token and user info to localStorage after login/signup
 * @param {{ token: string, user: object }} param0
 */
export const saveAuthSession = ({ token, user }) => {
  localStorage.setItem('kalamitra_token', token)
  localStorage.setItem('kalamitra_user', JSON.stringify(user))
}

/**
 * Clear auth session from localStorage
 */
export const clearAuthSession = () => {
  localStorage.removeItem('kalamitra_token')
  localStorage.removeItem('kalamitra_user')
}

/**
 * Get currently stored user from localStorage
 * @returns {object|null}
 */
export const getStoredUser = () => {
  try {
    const user = localStorage.getItem('kalamitra_user')
    return user ? JSON.parse(user) : null
  } catch {
    return null
  }
}

/**
 * Check if user is currently logged in
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem('kalamitra_token')
}

export default api