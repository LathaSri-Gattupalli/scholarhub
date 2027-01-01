import axios from "axios";

// Set VITE_API_URI in Vercel to the deployed backend URL ending in /api.
// Local development falls back to the local Express server.
const apiBaseUrl =
  import.meta.env.VITE_API_URI || "http://localhost:5000/api";

const api = axios.create({
  baseURL: apiBaseUrl.replace(/\/$/, ""),
});

export default api;
