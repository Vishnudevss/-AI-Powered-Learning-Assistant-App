import mongoose from "mongoose";

const chatHistorySchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    documentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Document",
        required:true
    },
    messages:[{
         role:{
            type:String,
            enum:["user","assistant"],
            required:true
         },
         contents:{
            type:String,
            required:true,
         },
         timeStamp:{
            type:Date,
            default:Date.now
         },
         relevantChunks:{
            type:[Number],
            default:[]
         }
    }]
},{timestamps:true})

//indexing
chatHistorySchema.index({userId:1,documentId:1})

const chatHistory=mongoose.model("chatHistory",chatHistorySchema)

export default chatHistory;