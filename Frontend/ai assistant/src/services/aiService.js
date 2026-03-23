import axiosInstance from "../utils/axiosInstance";
import { AUTH_PATHS } from "../utils/apiPath";

const generateFlashcards=async(documentId,options)=>{
   try{
   const response=await axiosInstance.post(AUTH_PATHS.AI.GENERATE_FLASHCARDS,{
    documentId,
    ...options
   })
   return response.data
   }catch(error){
    throw  error.response?.data||{message:"Failed to generate flashcards"}
   }
}

const generateQuiz=async(documentId,options)=>{
 try{
  const response=await axiosInstance.post(AUTH_PATHS.AI.GENERATE_QUIZ,{
    documentId,
    ...options
  })
  return response.data
 }catch(error){
 throw error.response?.data||{message:"failed to generate quizes"}
 }
}

const generateSummary=async(documentId)=>{
    try{
      const response=await axiosInstance.post(AUTH_PATHS.AI.GENERATE_SUMMARY,{documentId});
      return response.data;
    }catch(error){
    throw error.response?.data||{message:"failed to geneate summmay"}
    }
}

const chat=async(documentId,message)=>{
   try{
       const response=await axiosInstance.post(AUTH_PATHS.AI.CHAT,{
        documentId,
        question:message
    })
    return response.data;
   }catch(error){
   throw error.response?.data||{message:"failed to geneate chat"}

   }
}

const explainConcept=async(documentId,concept)=>{
   try{
    const response=await axiosInstance.post(AUTH_PATHS.AI.EXPLAIN_CONCEPT,{
        documentId,
        concept
    })
    return response.data;
   }catch(error){
   throw error.response?.data||{message:"failed to explain concept"}
   }
}

const getChatHistory=async(documentId)=>{
    try{
     const response=await axiosInstance.get(AUTH_PATHS.AI.GET_CHAT_HISTROY(documentId));
     return response.data;
    }catch(error){
    throw error.response?.data||{message:"failed to get chatHistory"}
    }
}

const aiService={
    generateFlashcards,
    generateQuiz,
    generateSummary,
    getChatHistory,
    chat,
    explainConcept
}

export default aiService;