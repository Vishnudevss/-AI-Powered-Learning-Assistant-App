import axiosInstance from "../utils/axiosInstance";
import { AUTH_PATHS } from "../utils/apiPath";

const login=async(email,password)=>{
    try{
      const response=await axiosInstance.post(AUTH_PATHS.AUTH.LOGIN,{
        email,
        password
      });
      return response.data;
    }catch(error){
      throw error.response?.data||{message:"An unknown error occured"}
    }
}

const register=async(username,email,password)=>{
    try{
      const response=await axiosInstance.post(AUTH_PATHS.AUTH.RESGISTER,{
        username,
        email,
        password
      });

      return response.data;
    }catch(error){
     throw error.response?.data||{message:"Unknown error"}
    }
}


const getProfile=async()=>{
    try{
    const response=await axiosInstance.get(AUTH_PATHS.AUTH.GET_PROFILE)
    return response.data;
    }catch(error){
    throw error.response?.data||{message:"unknown error"}
    }    
}

const updateProfile=async(userData)=>{
  try{
     const response=await axiosInstance.put(AUTH_PATHS.AUTH.UPDATE_PROFILE,userData);
     return response.data;
  }catch(error){
   throw error.response?.data||{message:"unknown error"}
  }
}

const changePassword=async(passwords)=>{
  try{
  const response=await axiosInstance.post(AUTH_PATHS.AUTH.CHANGE_PASSWORD,passwords);
  return response.data;
  }catch(error){
 throw error.response?.data||{message:"unknown error"}
  }
}

const authService={
  login,
  register,
  getProfile,
  updateProfile,
  changePassword
}

export default authService;