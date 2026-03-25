import axios from "axios";

const API = axios.create({
  baseURL: "http://13.61.104.107:8000", // adjust base URL as per backend
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;
