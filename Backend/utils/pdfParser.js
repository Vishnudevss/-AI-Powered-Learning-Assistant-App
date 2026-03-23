import fs from "fs/promises";
import {PDFParse } from "pdf-parse";

export const extractTextFromPDF=async(filePath)=>{
    try{

    const dataBuffer=await fs.readFile(filePath);
    //pdf-parser expects a unit8Array, not a Buffer
    const parser=new PDFParse(new Uint8Array(dataBuffer));
    const data=await parser.getText();


    return{
        text:data.text,
        numPages:data.numPages,
        info:data.info
    }

    }catch(error){
       console.error("pdf parsing error",error);
       throw new Error("failed to extract text from pdf")
    }
}