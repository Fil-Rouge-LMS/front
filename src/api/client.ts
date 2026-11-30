import axios from 'axios'

export const apiClient = axios.create({
  // every API route is served under /api
  baseURL: `${import.meta.env.VITE_API_URL ?? ''}/api`,
  // sends the Better Auth session cookie to the API
  withCredentials: true,
})
