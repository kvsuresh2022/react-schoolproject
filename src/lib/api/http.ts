import axios from 'axios'
import { env } from '@/config/env'

export const http = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: 15000
})

http.interceptors.request.use((config) => {
  // Attach auth token here if needed
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    // Centralized error logging/handling
    // eslint-disable-next-line no-console
    console.error('API error:', error?.response?.status, error?.message)
    return Promise.reject(error)
  }
)
