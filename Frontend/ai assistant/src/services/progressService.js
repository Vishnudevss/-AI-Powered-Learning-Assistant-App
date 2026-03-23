import axiosInstance from "../utils/axiosInstance";
import { AUTH_PATHS } from "../utils/apiPath";

const getDashboardData=async()=>{
   try{
    const response=await axiosInstance.get(AUTH_PATHS.PROGRESS.GET_DASHBOARD);
    return response.data;
   }catch(error){
    throw error.response?.data||{message:"failed to fetch dashboarddata"}
   }
}

const progressService={
 getDashboardData
}

export default progressService;