import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "";

const api = axios.create({
  baseURL: `${BASE}/api`,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

export const sendContact = (data) => api.post("/contact", data);
export const getProjects = (params) => api.get("/projects", { params });

export default api;
