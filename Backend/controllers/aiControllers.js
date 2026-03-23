import Flashcard from "../models/Flashcard.js";
import Quiz from "../models/Quiz.js";
import Document from "../models/Document.js";
import * as geminiService from "../utils/geminiService.js";
import { findRelevantChunks } from "../utils/textChunker.js";
import chatHistory from "../models/chatHistory.js";

//generate flashcard

export const generateFlashcards = async (req, res, next) => {
  try {
    const { documentId, count = 10 } = req.body;

    if (!documentId) {
      return res.status(400).json({
        success: false,
        error: "Provide documentId",
        statusCode: 400
      });
    }

    const flashcardCount = Math.min(Math.max(parseInt(count) || 10, 1), 50);

    const document = await Document.findOne({
      _id: documentId,
      userId: req.user._id,
      status: "ready",
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        error: "No document found",
        statusCode: 404
      });
    }

    // Generate flashcards
    const cards = await geminiService.generateFlashcards(
      document.extractedText,
      flashcardCount
    );

    if (!cards || cards.length === 0) {
      return res.status(500).json({
        success: false,
        error: "Failed to generate flashcards",
      });
    }

    // Save to database
    const flashcardSet = await Flashcard.create({
      userId: req.user._id,
      documentId: document._id,
      cards: cards.map(card => ({
        question: card.question,
        answer: card.answer,
        difficulty: card.difficulty || "medium",
        reviewCount: 0,
        isStarred: false,
      })),
    });

    return res.status(201).json({
      success: true,
      data: flashcardSet,
      message: "Flashcards generated successfully",
    });

  } catch (error) {
    next(error);
  }
};


//generate quiz

export const generateQuiz = async (req, res, next) => {
  try {

    const { documentId, numQuestions = 5, title } = req.body;

    if (!documentId) {
      return res.status(400).json({
        success: false,
        error: "please provide documentId",
        statusCode: 400
      })
    };

    const document = await Document.findOne({
      _id: documentId,
      userId: req.user._id,
      status: "ready",
    });

    if (!document) {
      return res.status(400).json({
        success: false,
        error: "document not found",
        statusCode: 400
      })
    };

    //generate question using gemini
    const questions = await geminiService.generateQuiz(
      document.extractedText,
      parseInt(numQuestions)
    );

    //save in db
    const quiz = await Quiz.create({
      userId: req.user._id,
      documentId: document._id,
      title: title || `${document.title}-quiz`,
      questions: questions,
      totalQuestions: questions.length,
      userAnswers: [],
      score: 0
    });

    res.status(201).json({
      success: true,
      data: quiz,
      message: "quiz generated successfully",
    })
  } catch (error) {
    next(error)
  }
}

//summary of pdf
export const generateSummary = async (req, res, next) => {
  try {

    const { documentId } = req.body;


    if (!documentId) {
      return res.status(400).json({
        success: false,
        error: "please provide documentId",
        statusCode: 400
      })
    };

    const document = await Document.findOne({
      _id: documentId,
      userId: req.user._id,
      status: "ready"
    })

    if (!document) {
      return res.status(400).json({
        success: false,
        error: "document not found",
        statusCode: 400
      })
    };

    const summary = await geminiService.generateSummary(document.extractedText);

    res.status(200).json({
      success: true,
      data: {
        documentId: documentId,
        documentTitle: document.title,
        summary: summary
      },
      message: "successfully created summary"

    });

  } catch (error) {
    next(error)
  }
}


export const chat = async (req, res, next) => {
  try {

    const { documentId, question } = req.body;

    if (!documentId || !question) {
      return res.status(400).json({
        success: false,
        error: "provide documentid/question",
        statusCode: 400
      })
    };

    const document = await Document.findOne({
      _id: documentId,
      userId: req.user._id,
      status: "ready"
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        error: "document not found",
        statusCode: 404
      })
    };

    const relevantChunks = findRelevantChunks(document.chunks, question, 3)
    const chunkIndices = relevantChunks.map(c => c.chunkIndex);
  
     


    let chathistory = await chatHistory.findOne({
      userId: req.user._id,
      documentId: document._id
    })

    if (!chathistory) {
        chathistory = await chatHistory.create({
        userId: req.user._id,
        documentId: document._id,
        messages:[],
      })
    };

    const answer=await geminiService.chatWithContext(question,relevantChunks);
    

    chathistory.messages.push(
    {
      role:"user",
      contents:question,
      timestamp:new Date(),
      relevantChunks:[]
    },
    {
      role:"assistant",
      contents:answer,
      timestamp:new Date(),
      relevantChunks:chunkIndices
    }
    );

    await chathistory.save();

    res.status(200).json({
      success:true,
      data:{
        question,
        answer,
        relevantChunks:chunkIndices,
        chatHistoryId:chathistory._id,
      },
      message:"response generated success"
    });
  } catch (error) {
   next(error);
  }
}


export const explainConcept = async (req, res, next) => {
  try {

   const{documentId,concept}=req.body;

   if(!documentId){
    return res.status(400).json({
      success:false,
      error:"documentid not provided",
      statusCode:400,
    })
   };

   const document=await Document.findOne({
      _id:documentId,
      userId:req.user._id,
      status:"ready",
   });

   if(!document){
      return res.status(400).json({
      success:false,
      error:"documentid not provided",
      statusCode:400,
    })
   }
  
   const relevantChunks = findRelevantChunks(document.chunks,concept, 3)
   const context = relevantChunks.map(c => c.content).join(`\n\n`);
  

   const explanation= await geminiService.explainConcept(concept,context)

    res.status(201).json({
      success:true,
      data:{
        concept,
        explanation,
        relevantChunks:relevantChunks.map(c=>c.chunkIndex)

      },
      message:"explanation generated successfully"
    })
  } catch (error) {

  }
}


export const getChatHistory = async (req, res, next) => {
  try {
  
    const{documentId}=req.params;

    if(!documentId){
      return res.status(400).json({
        success:false,
        error:"document id not provided",
        statusCode:400
      })
    };

    const chathistory=await chatHistory.findOne({
      userId:req.user._id,
      documentId:documentId
    }).select("messages")


    if(!chathistory){
      return res.status(200).json({
        success:true,
        data:[],
        message:"no chat history found"
      })
    }
   
    return res.status(200).json({
        success:true,
        data:chathistory.messages,
        message:"chat history retreived successfully"
      }) 
  } catch (error) {
  next(error);
  }
}

