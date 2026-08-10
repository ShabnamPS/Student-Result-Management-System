import axios from "axios";

// ✅ Base URL for your backend API
export const API_BASE_URL = "https://localhost:7218";

// ✅ Create a reusable Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
