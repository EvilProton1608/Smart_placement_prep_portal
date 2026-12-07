import axios from "axios";

const API = axios.create({
  baseURL: "https://smart-placement-prep-portal.onrender.com/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;