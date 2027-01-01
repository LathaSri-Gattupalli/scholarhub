import axios from "axios";

// VITE_API_URI must include the backend API prefix, e.g.
// https://scholarhub-lime.vercel.app/api
const apiBaseUrl =
  import.meta.env.VITE_API_URI || "http://localhost:5000/api";

const api = axios.create({
  baseURL: apiBaseUrl.replace(/\/$/, ""),
});

export default api;
