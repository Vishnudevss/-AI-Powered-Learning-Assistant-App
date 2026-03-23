import React,{useState} from 'react'
import { useParams } from 'react-router-dom'
import { Sparkles,BookOpen,Lightbulb } from 'lucide-react'
import aiService from '../../services/aiService'
import toast from 'react-hot-toast'
import Markdown from 'react-markdown'
import Modal from '../common/Modal'
import MarkdownRenderer from '../common/Markdownrender'
const AiAction = () => {

  const {id:documentId}=useParams();
  const[loadingAction,setLoadingAction]=useState(null);
  const[isModalOpen,setIsModalOpen]=useState(false);
  const[modalContent,setModalContent]=useState("");
  const[modalTitle,setModalTitle]=useState("");
  const[concept,setConcept]=useState("");

const handleGenerateSummary=async()=>{
    setLoadingAction("summary");
    try{
     const response = await aiService.generateSummary(documentId);
     const summary = response.data.summary;
     setModalTitle("Generated Summary");
     setModalContent(summary);
     setIsModalOpen(true)
     console.log(summary);
    }catch(error){
    toast.error("Failed to generate summay")
    }finally{
     setLoadingAction(null)
    }
}

const handleExplainConcept=async(e)=>{
    e.preventDefault();
    if(!concept.trim()){
        toast.error("Please enter a concept to explain");
        return
    }
    setLoadingAction("explain");
    try{
      const response= await aiService.explainConcept(
        documentId,
         concept
      );
      const explanation=response.data.explanation;
      setModalTitle(`Explanation of ${concept}`);
      setModalContent(explanation);
      setIsModalOpen(true)
      setConcept("")
    }catch(error){
      toast.error("failed to explain concept")
    }finally{
        setLoadingAction(null)
    }
}




return (
  <div className="bg-white border border-slate-200/70 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">

    {/* Header */}
    <div className="px-6 py-5 border-b border-slate-200/70 bg-gradient-to-r from-white to-slate-50">
      <div className="flex items-center gap-3">

        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-md shadow-emerald-500/20">
          <Sparkles className="w-5 h-5 text-white" strokeWidth={2}/>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900 tracking-tight">
            AI Assistant
          </h3>
          <p className="text-xs text-slate-500">
            Powered by advanced AI
          </p>
        </div>

      </div>
    </div>


    {/* Body */}
    <div className="p-6 space-y-6">

      {/* Generate Summary Card */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-[2px]">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div className="flex items-center gap-4">

            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shadow-sm">
              <BookOpen className="w-5 h-5 text-blue-600" strokeWidth={2}/>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Generate Summary
              </h4>

              <p className="text-sm text-slate-500">
                Get a concise summary of the entire document.
              </p>
            </div>

          </div>

          <button
            onClick={handleGenerateSummary}
            disabled={loadingAction === "summary"}
            className="
              px-5 py-2
              rounded-xl
              text-sm font-medium
              text-white
              bg-gradient-to-r from-emerald-400 to-teal-500
              hover:from-emerald-500 hover:to-teal-600
              hover:shadow-lg hover:shadow-emerald-400/30
              active:scale-95
              transition-all duration-200
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
           {loadingAction==="summary"
            ? <span className="animate-pulse">Loading...</span>
            : "Summarize"}
          </button>

        </div>
      </div>


      {/* Explain Concept Card */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-[2px]">

        <form onSubmit={handleExplainConcept} className="space-y-5">

          <div className="flex items-center gap-4">

            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center shadow-sm">
              <Lightbulb className="w-5 h-5 text-amber-600" strokeWidth={2}/>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Explain a Concept
              </h4>

              <p className="text-sm text-slate-500">
                Enter a topic from the document for a detailed explanation.
              </p>
            </div>

          </div>


          {/* Input + Button */}
          <div className="flex flex-col sm:flex-row gap-3">

            <input
              type="text"
              value={concept}
              onChange={(e)=>setConcept(e.target.value)}
              placeholder="eg., React Hooks"
              disabled={loadingAction === "explain"}
              className="
                flex-1 h-11 px-4
                border border-slate-300
                rounded-xl
                text-sm
                bg-white
                placeholder-slate-400
                focus:outline-none
                focus:ring-2
                focus:ring-emerald-400
                focus:border-emerald-400
                transition-all
              "
            />

            <button
              type="submit"
              disabled={loadingAction === "explain" || !concept.trim()}
              className="
                px-5 py-2
                rounded-xl
                text-sm font-medium
                text-white
                bg-gradient-to-r from-emerald-400 to-teal-500
                hover:from-emerald-500 hover:to-teal-600
                hover:shadow-lg hover:shadow-emerald-400/30
                active:scale-95
                transition-all duration-200
                disabled:opacity-50
                disabled:cursor-not-allowed
              "
            >
              {loadingAction === "explain"
                ? <span className="animate-pulse">Loading...</span>
                : "Explain"}
            </button>

          </div>

        </form>

      </div>


      {/* Result Modal */}
      <Modal 
        isOpen={isModalOpen}
        onClose={()=>setIsModalOpen(false)}
        title={modalTitle}
      >  
        <div className="max-h-[60vh] overflow-y-auto prose prose-sm max-w-none prose-slate">
          <MarkdownRenderer contents={modalContent}/>
        </div>
      </Modal>

    </div>
  </div>
)
}

export default AiAction