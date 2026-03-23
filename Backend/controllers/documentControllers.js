import Document from "../models/Document.js";
import Flashcard from "../models/Flashcard.js";
import Quiz from "../models/Quiz.js";
import { extractTextFromPDF } from "../utils/pdfParser.js";
import { chunkText } from "../utils/textChunker.js";
import fs from "fs/promises";
import mongoose from "mongoose";





export const uploadDocument = async (req, res, next) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                succus: false,
                error: "please provide a file",
                statusCode: 400
            });

        }

        const { title } = req.body;

        if (!title) {
            //delete uploaded file if no title
            await fs.unlink(req.file.path);

            return res.status(400).json({
                succus: false,
                error: "please provide a file title",
                statusCode: 400
            });
        }

        //construct url for the uploaded file

        const baseUrl = `http://localhost:${process.env.PORT}`;
        const fileUrl = `${baseUrl}/uploads/documents/${req.file.filename}`;

        const document = await Document.create({
            userId: req.user._id,
            title,
            fileName: req.file.originalname,
            filePath: fileUrl,
            fileSize: req.file.size,
            status: "processing"

        });

        //helper function 
        processPDF(document._id, req.file.path).catch(err => {
            console.error("pdfprocessing error", err)
        })


        res.status(201).json({
            success: true,
            data: document,
            message: "document uploaded successfully processing in progress..."
        });
    } catch (error) {
        //clean file is error

        if (req.file) {
            await fs.unlink(req.file.path).catch(() => { })
        }

    }
}

//helper function-extracttestfromPDF,textchunks

const processPDF = async (documentId, filePath) => {

    try {
        const { text } = await extractTextFromPDF(filePath);

        const chunks = chunkText(text, 500, 50);

        //updating document
        await Document.findByIdAndUpdate(documentId, {
            extractedText: text,
            chunks: chunks,
            status: "ready"
        })

        console.log(`Document ${documentId} processed successfully`);
    }
    catch (err) {
        console.log(`error processing vdocument ${documentId}`, err)

        await Document.findByIdAndUpdate(documentId, {
            status: "failed"
        })
    }

}



export const getDocuments = async (req, res, next) => {
    try {

        const documents = await Document.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(req.user._id) } },
            {
                $lookup: {
                    from: "flashcards",
                    localField: "_id",
                    foreignField: "documentId",
                    as: "flashcardSets"
                }
            },

            {
                $lookup: {
                    from: "quizzes",
                    localField: "_id",
                    foreignField: "documentId",
                    as: "quizzes"
                }
            },
            {
                $addFields: {
                    flashcardCount: { $size: "$flashcardSets" },
                    quizCount: { $size: "$quizzes" }
                }
            },
            {
                $project: {
                    extractedText: 0,
                    chunks: 0,
                    flashcardSets: 0,
                    quizzes: 0
                }
            }
            ,
            {
                $sort: { uploadDate: -1 }
            }
        ]);

        res.status(200).json({
            success: true,
            count: documents.length,
            data: documents,
        });


    } catch (error) {


    }

}

export const getDocument = async (req, res, next) => {
    try {

        const document = await Document.findOne({
            _id: req.params.id,
            userId: req.user._id,
        })

        if (!document) {
            return res.status(404).json({
                success: false,
                error: "Document not found",
                statusCode: 404,
            })
        }

        //flashcard and quizz count of each document
        const flashcardCount = await Flashcard.countDocuments({ documentId: document._id, userId: req.params.id });
        const quizzCount = await Quiz.countDocuments({ documentId: document._id, userId: req.params.id });

        //update last accessed
        document.lastAccessed = Date.now();
        await document.save();

        //attach the flashcard and quiz count 
        const documentData = document.toObject();
        documentData.flashcardCount = flashcardCount;
        documentData.quizzCount = quizzCount;

        return res.status(201).json({
            success: true,
            data: documentData,
        })


    } catch (error) {
        next(error);

    }
}


export const deleteDocument = async (req, res, next) => {

    try {

     const document=await Document.findOne({
        _id:req.params.id,
        userId:req.user._id,
     })

     if(!document){
        return res.status(404).json({
            success:false,
            error:"document not found",
            statusCode:404,
        })
     }


     //dele from file system
     await fs.unlink(document.filePath).catch(()=>{})

     //delete from database
     await document.deleteOne();

     res.status(200).json({
        success:true,
        message:"document deleted successfully"
     })
    } catch (error) {

    next(error)
    }


}


