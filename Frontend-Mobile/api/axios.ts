import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  
});

api.interceptors.request.use((config) => {
  const token = AsyncStorage.getItem("token"); 
  const AdminToken = AsyncStorage.getItem("admintoken"); 

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if(AdminToken){
    config.headers.Authorization = `Bearer ${AdminToken}`;
  }


  return config;
});