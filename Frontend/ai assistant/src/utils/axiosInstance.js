import axios from "axios";
import { BASE_URL } from "../utils/apiPath";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 80000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});


axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("token");

    if (accessToken) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if(error.response){
    if(error.response?.status === 401) {
      console.log("Unauthorized - Redirecting to login");

      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    else if(error.response?.status === 500) {
      console.log("sever error")
      
    }
}
    return Promise.reject(error);
  }
);

export default axiosInstance;