import axios from "axios";
import { useParams } from "react-router-dom";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

});

api.interceptors.request.use((config) => {
  const websiteId = window.location.pathname.split("/")[1];

  const token = localStorage.getItem("token");
  const adminToken = localStorage.getItem("admintoken");
  const csmToken = localStorage.getItem(`${websiteId}_token`);

  if (csmToken) {
    config.headers.Authorization = `Bearer ${csmToken}`;
  } else if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else if (adminToken) {
    config.headers.Authorization = `Bearer ${adminToken}`;
  }

  return config;
});