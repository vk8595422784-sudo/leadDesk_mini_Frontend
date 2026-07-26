import axios from "axios";
console.log("ENV VALUE:", import.meta.env.VITE_API_URL);
const baseURL = import.meta?.env?.VITE_API_URL || "http://localhost:7000/api";

const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

let authToken = null;

export const setAuthToken = (token) => {
  authToken = token;
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

export const clearAuthToken = () => setAuthToken(null);

api.interceptors.request.use(
  (config) => {
    if (authToken && config.headers) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
  },
  (err) => Promise.reject(err),
);

api.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err),
);

export default api;
