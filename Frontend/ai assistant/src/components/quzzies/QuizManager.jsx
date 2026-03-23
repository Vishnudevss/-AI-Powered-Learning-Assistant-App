import React,{useEffect,useState} from 'react'
import { Plus,Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

import quizService from "../../services/quizService";
import aiService from '../../services/aiService';
import Spinner from '../common/Spinner';
import Button from "../common/Button";
import Modal from '../common/Modal';
import QuizCard from './QuizCard';
import EmptyState from '../common/EmptyState';

const QuizManager = ({documentId}) => {

  const[quizzes,setQuizzes]=useState([]);
  const[loading,setLoading]=useState(true)
 const[generating,setGenerating]=useState(false)
  const[isGenerateModalOpen,setIsGenerateModalOpen]=useState(false);
  const[numquestions,setNumquetions]=useState(5);

  const[isDeleteModalOpen,setIsDeleteModalOpen]=useState(false);
  const[deleting,setDeleting]=useState(false);
  const[selectedQuiz,setSelectedQuiz]=useState(null);

   const fetchQuizzes=async()=>{
     setLoading(true);
     try{
      const data=await quizService.getQuizzesForDocument(documentId);
      setQuizzes(data.data);
     }catch(error){
      toast.error("Failed to fetch quizzes");
      console.error(error);
     }finally{
      setLoading(false);
     }
   }


   useEffect(()=>{
        if(documentId){
            fetchQuizzes()
        }
   },[documentId])

   const handleGeneratequiz=async(e)=>{
         e.preventDefault();
         setGenerating(true);
         try{
          await aiService.generateQuiz(documentId,{numquestions});
          toast.success("Quiz generated successfully");
          setIsGenerateModalOpen(false);
          fetchQuizzes()
         }catch(error){
            toast.error(error.message||"Failed to generate quiz");
         }finally{
           setGenerating(false);
         }
   };
 
   const handleDeleteRequest=(quiz)=>{
    setSelectedQuiz(quiz);
    setIsDeleteModalOpen(true);
   }

  
   const handleConfirmDelete=async()=>{
      if(!selectedQuiz) return;
      setDeleting(true);
      try{
         await quizService.deleteQuiz(selectedQuiz._id);
         toast.success("Quiz deleted");
         setIsDeleteModalOpen(false);
         setSelectedQuiz(null);
         setQuizzes(quizzes.filter(q=>q._id !== selectedQuiz._id))
      }catch(error){
         toast.error(error.message||"failed to delete quiz")
      }finally{
        setDeleting(false)
      }
   }

   const renderQuizContent=()=>{
       if(loading){
         return <Spinner/>
       }

       if(quizzes.length===0){
        return(
            <EmptyState 
               title="No Quizzes Yet"
               description="Generate Quiz from your document to test your knowledge."
            />
        )
       }


     return(
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
             {quizzes.map((quiz)=>(
               <QuizCard
                 key={quiz._id} 
                 quiz={quiz} 
                 onDelete={handleDeleteRequest}/>
             ))}
        </div>
     )
   }


  return (
    <div className='bg-white borer border-neutral-200 rounded-lg p-6 '>
        <div className='flex justify-end gap-2 mb-4'>
            <Button onClick={()=>setIsGenerateModalOpen(true)}>
             <Plus size={16} />
             Generate Quiz
            </Button>
        </div>
      
       {renderQuizContent()}
       
       {/*quiz generatiom */}
<Modal 
  isOpen={isGenerateModalOpen}
  onClose={() => setIsGenerateModalOpen(false)}
  title="Generate New Quiz"
>
  <form onSubmit={handleGeneratequiz} className="space-y-4">
    {/* Number of Questions Input */}
    <div>
      <label className="block text-xs font-medium text-neutral-700 mb-1.5">
        Number of Questions
      </label>
      <input 
        type="number"
        value={numquestions}
        onChange={(e) => setNumquetions(Math.max(1, parseInt(e.target.value) || 1))}
        min="1"
        required
        className="w-full h-9 px-3 border border-neutral-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
      />
    </div>

    {/* Action Buttons */}
    <div className="flex justify-end gap-2 pt-2">
      {/* Cancel button */}
      <Button 
        type="button"
        variant="secondary"
        onClick={() => setIsGenerateModalOpen(false)}
        disabled={generating}
        className="px-4 py-2 text-sm font-medium text-neutral-600 bg-white border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors disabled:opacity-50"
      >
        Cancel
      </Button>
      
      {/* Generate button */}
      <Button 
        type="submit" 
        disabled={generating}
        className="px-4 py-2 text-sm font-medium text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[80px] flex items-center justify-center"
      >
        {generating ? "Generating..." : "Generate"}
      </Button>
    </div>
  </form>
</Modal>



    {/*delete conformation*/}
    <Modal 
    isOpen={isDeleteModalOpen}
    onClose={()=>setIsDeleteModalOpen(false)}
    title="Confirm delete quiz"
    >
      <div className=''>
         <p className=''>
           Are you sur you want to delete quiz:<span className=''>{selectedQuiz?.title||"this quiz"}</span>?this action cannot be undone
         </p>
         <div className=''>
           <Button
            type="button"
            variant='outline'
            onClick={()=>setIsDeleteModalOpen(false)}
            disabled={deleting}          
           >
            Cancel
           </Button>
           <Button 
            onClick={handleConfirmDelete}
            disabled={deleting}
            className=''
           >
             {deleting?"Deleting..":"Delete"}
           </Button>
         </div>
      </div>
    </Modal>
    </div>
  )
}

export default QuizManager