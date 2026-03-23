import React,{useEffect,useState} from 'react'
import flashcardService from "../../services/flashcardService";
import PageHeader from '../../components/common/PageHeader';
import Spinner from '../../components/common/Spinner';
import EmptyState from "../../components/common/EmptyState";
import FlashcardSetCard from "../../components/flashcards/FlashcardSetCard"
import toast from 'react-hot-toast';

const FlashcardList = () => {

 const [flascardSets,setFlashcardSets]=useState([]);
 const[loading,setLoading]=useState(true)

  useEffect(()=>{
      const fetchFlashcardSets=async()=>{
        try{
         const response=await flashcardService.getAllFlashcardSets();
         setFlashcardSets(response.data);
        }catch(error){
          toast.error("Failed to fetch flashcard sets")
          console.error(error);
        }finally{
         setLoading(false);
        }
      }

      fetchFlashcardSets()
  },[]);

  const renderContent=()=>{

    if(loading){
      return <Spinner/>
    }
  

  if(flascardSets.length===0){
    return(
      <EmptyState 
       title="No Flashcard Sets Found"
       description="You haven't generated any flashcards yet."
      />
    )
  }

  return(
     <div className='grid grid-col-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
       {flascardSets.map((set)=>(
         <FlashcardSetCard key={set._id} flashcardSet={set} />
       ))}
     </div>
  )
}

  return (
    <div>
      <PageHeader title="All Flashcard Sets" />
      {renderContent()}
    </div>
  )
}

export default FlashcardList