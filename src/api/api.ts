// src/api/api.ts
import axios from "axios";
import { getToken } from "../utils/authStorage";

const LOCAL_IP = "10.0.2.2";



const BASE_URL = `http://${LOCAL_IP}:3000`;

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

// Attach token automatically
api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log('API Request:', config.method?.toUpperCase(), config.url, config.data || config.params);
  return config;
});

// Response interceptor to log responses
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.config.method?.toUpperCase(), response.config.url, response.data);
    return response;
  },
  (error) => {
    console.log('API Error:', error.config?.method?.toUpperCase(), error.config?.url, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
