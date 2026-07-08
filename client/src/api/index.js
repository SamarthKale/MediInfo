/**
 * api/index.js - Centralized Axios API Client
 *
 * All API calls go through this module for easy refactoring.
 */

import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// ---- Medicines ----
export const getMedicines = () => api.get("/medicines");
export const addMedicine = (data) => api.post("/medicines", data);
export const updateMedicine = (id, data) => api.put(`/medicines/${id}`, data);
export const deleteMedicine = (id) => api.delete(`/medicines/${id}`);

// ---- History ----
export const getHistory = () => api.get("/history");

// ---- Telegram ----
export const getTelegramStatus = () => api.get("/telegram");
export const connectTelegram = (data) => api.post("/telegram/connect", data);

export default api;
