import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); 
  const AdminToken = localStorage.getItem("admintoken"); 

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if(AdminToken){
    config.headers.Authorization = `Bearer ${AdminToken}`;
  }


  return config;
});