import axios from "axios";
import { getToken } from "./auth";

const baseURL =
  (import.meta.env.VITE_API_URL as string) || "http://localhost:5000";

const axiosClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token && config.headers) {
    config.headers.Authorization = `${token}`;
  }
  return config;
});

export default axiosClient;
