import axios from 'axios'

// In production, use relative URLs. In development, use full URLs
const API_BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:3001/api')
const MOCK_STEAM_URL = import.meta.env.VITE_MOCK_STEAM_URL || (import.meta.env.PROD ? '/api/mock-steam' : 'http://localhost:3002')

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
})

// Add auth token and steam user to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  
  // Add steam user header for backend authentication
  const steamUser = localStorage.getItem('steamUser')
  if (steamUser) {
    config.headers['x-steam-user'] = steamUser
  }
  
  return config
})

// Auth API
export const authAPI = {
  login: (userData) => {
    // Accept either username string (old) or user object (new)
    if (typeof userData === 'string') {
      return api.post('/auth/steam/login', { username: userData })
    }
    return api.post('/auth/steam/login', userData)
  },
  connectWallet: (steamId, walletAddress) => api.post('/auth/wallet/connect', { steamId, walletAddress }),
  getCurrentUser: () => api.get('/auth/me'),
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('steamUser')
    return Promise.resolve()
  }
}

// Steam Mock API
export const steamAPI = {
  getAuth: () => axios.get(`${MOCK_STEAM_URL}/steam/auth`),
  login: (username) => axios.post(`${MOCK_STEAM_URL}/steam/login`, { username }),
  getInventory: (steamId) => axios.get(`${MOCK_STEAM_URL}/steam/user/${steamId}/inventory`),
  sendTradeOffer: (data) => axios.post(`${MOCK_STEAM_URL}/steam/tradeoffer/send`, data),
  acceptTradeOffer: (tradeOfferId) => axios.post(`${MOCK_STEAM_URL}/steam/tradeoffer/accept`, { tradeOfferId })
}

// Inventory API
export const inventoryAPI = {
  getMyInventory: () => api.get('/inventory'),
  getInventoryBySteamId: (steamId) => api.get(`/inventory/${steamId}`)
}

// NFT API
export const nftAPI = {
  mint: (data) => api.post('/nft/mint', data),
  listForSale: (data) => api.post('/nft/list', data),
  getListing: (listingId) => api.get(`/nft/listing/${listingId}`),
  buy: (listingId, data) => api.post(`/nft/buy/${listingId}`, data)
}

// Trade API
export const tradeAPI = {
  createTrade: (data) => api.post('/trade', data),
  getTrade: (tradeId) => api.get(`/trade/${tradeId}`),
  getMyTrades: () => api.get('/trade/my-trades'),
  getMarketplace: () => api.get('/trade/marketplace')
}

// Meme API
export const memeAPI = {
  getMemes: () => api.get('/memes')
}

export default api

