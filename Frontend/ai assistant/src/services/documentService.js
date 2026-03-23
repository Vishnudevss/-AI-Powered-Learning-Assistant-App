import axiosInstance from "../utils/axiosInstance";
import { AUTH_PATHS } from "../utils/apiPath";

const getDocuments=async()=>{
    try{
     const response=await axiosInstance.get(AUTH_PATHS.DOCUMENTS.GET_DOCUMENTS);
     return response.data

    }catch(error){
    throw error.response?.data||{message:"failed to fetch document"}
    }
}

const uploadDocument=async(formData)=>{
    try{
     const response=await axiosInstance.post(AUTH_PATHS.DOCUMENTS.UPLOAD,formData,{
        headers:{
           "Content-Type":"multipart/form-data"
        }
     }
     );
     return response.data

    }catch(error){
    throw error.response?.data||{message:"failed to upload document"}
    }
}

const deleteDocument=async(id)=>{
    try{
     const response=await axiosInstance.delete(AUTH_PATHS.DOCUMENTS.DELETE_DOCUMENT(id));
     return response.data

    }catch(error){
    throw error.response?.data||{message:"failed to delete document"}
    }
}


const getDocumentById=async(id)=>{
    try{
     const response=await axiosInstance.get(AUTH_PATHS.DOCUMENTS.GET_DOCUMENT_BY_ID(id));
     return response.data

    }catch(error){
    throw error.response?.data||{message:"failed to get document"}
    }
}

const documentService={
    getDocuments,
    getDocumentById,
    uploadDocument,
    deleteDocument
}

export default documentService;