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
  const forgettoken = localStorage.getItem("forgettoken");

  if (csmToken) {
    config.headers.Authorization = `Bearer ${csmToken}`;
  } else if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else if (adminToken) {
    config.headers.Authorization = `Bearer ${adminToken}`;
  }

  else if (forgettoken) {
    config.headers.Authorization = `Bearer ${forgettoken}`;
  }

  return config;
});