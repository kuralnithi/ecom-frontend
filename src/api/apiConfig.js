import axios from "axios";
import { BACKEND_URL } from "../constants/constants";

const api = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("ecom-token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Only retry once
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem("refresh_token");
        if (!refreshToken) throw new Error("No refresh token found");

        const { data } = await api.post("/api/user/refresh-token", {
          refresh_token: refreshToken,
        });

        localStorage.setItem("ecom-token", data.access_token);
        localStorage.setItem("refresh_token", data.refresh_token || refreshToken);

        originalRequest.headers.Authorization = `Bearer ${data.access_token}`;
        return api(originalRequest); // retry original request
      } catch (refreshError) {
        // If refresh fails, clear tokens
        localStorage.removeItem("ecom-token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/login"; // redirect to login
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
