import axiosInstance from "../utils/axiosInstance";
import { AUTH_PATHS } from "../utils/apiPath";

const getQuizzesForDocument=async(documentId)=>{
    try{
     const response=await axiosInstance.get(AUTH_PATHS.QUIZZES.GET_QUIZZES_FOR_DOC(documentId));
     return response.data
    }catch(error){
      throw error.response?.data||{message:"failed to get quizzes"}
    }
}

const getQuizById=async(quizId)=>{
  try{
   const response=await axiosInstance.get(AUTH_PATHS.QUIZZES.GET_QUIZ_BY_ID(quizId));
     return response.data 
  }catch(error){
  throw error.response?.data||{message:"failed to get quizzes"}
  }
}

const submitQuiz=async(quizId,answers)=>{
  try{
   const response=await axiosInstance.post(AUTH_PATHS.QUIZZES.SUBMIT_QUIZ(quizId),{answers});
   return response.data 
  }catch(error){
  throw error.response?.data||{message:"failed to submit quizzes"}
  }
}

const getQuizResults=async(quizId)=>{
  try{
   const response=await axiosInstance.get(AUTH_PATHS.QUIZZES.GET_QUIZ_RESULTS(quizId));
     return response.data 
  }catch(error){
  throw error.response?.data||{message:"failed to get result of  quizzes"}
  }
}

const deleteQuiz=async(quizId)=>{
  try{
   const response=await axiosInstance.delete(AUTH_PATHS.QUIZZES.DELETE_QUIZ(quizId));
     return response.data 
  }catch(error){
  throw error.response?.data||{message:"failed to delete quizzes"}
  }
}

const quizService={
    getQuizById,
    getQuizzesForDocument,
    getQuizResults,
    submitQuiz,
    deleteQuiz
};

export default quizService;