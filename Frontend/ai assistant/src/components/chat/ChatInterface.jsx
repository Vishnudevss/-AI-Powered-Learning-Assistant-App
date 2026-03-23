import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Sparkles } from 'lucide-react';
import { useParams } from 'react-router-dom';
import aiService from "../../services/aiService";
import { useAuth } from "../../context/Authcontext";
import Spinner from '../common/Spinner';
import Markdownrender from '../common/Markdownrender';


const ChatInterface = () => {

  const { id: documentId } = useParams();

  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [intialLoading, setIntialLoading] = useState(true)
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  };

  useEffect(() => {
    const fetchChatHistory = async () => {
      try {
        setIntialLoading(true);
        const response = await aiService.getChatHistory(documentId);
        setHistory(response.data)
        console.log("response",response);
      } catch (error) {
        console.error("failed to fetch chat history", error)
      } finally {
        setIntialLoading(false);
      }
    }
    fetchChatHistory()

  }, [documentId])


  useEffect(() => {
    scrollToBottom()
  }, [history]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = { role: "user", contents: message, timestamp: new Date() };
    setHistory(prev => [...prev, userMessage]);
    setMessage("");
    setLoading(true);

    try {
      const response = await aiService.chat(documentId, userMessage.contents);
      const assistantMessage = {
        role: "assistant",
        contents: response.data.answer,
        timestamp: new Date(),
        relevantChunks: response.data.relevantChunks
      };
      setHistory(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("chat error", error);
      const erroMessage = {
        role: "assistant",
        contents: "sorry i encountered an error.please try again",
        timestamp: new Date()
      }
    } finally {
      setLoading(false);
    }
  };




 const renderMessage = (msg, index) => {
  const isUser = msg.role === "user";

  return (
    <div
      key={index}
      className={`flex items-start gap-3 my-5 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* AI Avatar */}
      {!isUser && (
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-md flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-white" strokeWidth={2} />
        </div>
      )}

      {/* Message Bubble */}
      <div
        className={`
        px-4 py-3
        rounded-2xl
        text-sm
        leading-relaxed
        shadow-sm
        max-w-[80%] sm:max-w-lg md:max-w-xl
        ${
          isUser
            ? "bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-br-md"
            : "bg-white border border-slate-200 text-slate-900 rounded-bl-md"
        }
      `}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{msg.contents}</p>
        ) : (
          <div className="prose prose-sm max-w-none prose-slate">
            <Markdownrender contents={msg.contents} />
          </div>
        )}
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-slate-700 font-semibold text-xs sm:text-sm shrink-0 shadow-sm">
          {user?.username?.charAt(0)?.toUpperCase() || "U"}
        </div>
      )}
    </div>
  );
};




  if (intialLoading) {
    return (<div className='flex flex-col h-[70vh] bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl items-center justify-center shadow-xl shadow-slate-200/50'>
      <div className='w-14 h-14 rounded-2xl bg-linear-to-br from-emerald-100 to-teal-100 flex items-center justify-center mb-4'>
        <MessageSquare className='w-7 h-7 text-emerald-600' strokeWidth={2} />
      </div>
      <Spinner />
      <p className='text-sm text-slate-900 mt-3 font-medium'>Loading chat history....</p>
    </div>)
  }



  return (
    <div className='flex flex-col h-[70vh] bg-white/80 backdrop-blur-xl border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden'>
      {/*Message area*/}
      <div className='flex-1 p-6 overflow-y-auto bg-linear-to-br from-slate-50/50 via-white/50 to-slate-100/50'>
        {history.length === 0 ? (
          <div className='flex flex-col items-center justify-center h-full text-center'>
            <div className='w-16 h-16 rounded-2xl bg-linear-to-br from-emerald-100 to-teal-100 flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/50'>
              <MessageSquare className='w-8 h-8 text-emerald-600' strokeWidth={2} />
            </div>
            <h3 className='text-base font-semibold text-slate-900 mb-2'>Start a conversation</h3>
            <p className='text-sm text-slate-500'>ask me anything about the document</p>
          </div>
        ) : (
          history.map(renderMessage)
        )}
        <div ref={messagesEndRef}>
          {loading && (
            <div className='flex items-center gap-3 my-4'>
              <div className='w-9 h-9 rounded-xl bg-linear-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/25 flex items-center justify-center shrink-0'>
                <Sparkles className='w-4 h-4 text-white' strokeWidth={2} />
              </div>
              <div className='flex items-center gap-2 px-4 py-3 rounded-2xl rounded-bl-md bg-white border border-slate-100'>
                <div className='flex gap-1'>
                  <span className='w-2 h-2 bg-slate-400 rounded-full animate-bounce' style={{ animationDelay: "0ms" }}></span>
                  <span className='w-2 h-2 bg-slate-400 rounded-full animate-bounce' style={{ animationDelay: "150ms" }}></span>
                  <span className='w-2 h-2 bg-slate-400 rounded-full animate-bounce' style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>


      {/*input*/}
      <div className='p-5 border-t border-slate-200/50 bg-white/80'>
        <form onSubmit={handleSendMessage} className='flex items-center gap-3'>
          <input 
           type="text"
           value={message}
           onChange={(e)=>setMessage(e.target.value)}
           placeholder='Ask a follow-up question....'
           className='flex-1 h-12 px-4 border-2 border-slate-200 rounded-xl bg-slate-50/50  text-slate-900 placeholder-slate-400 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-emerald-500 focus:bg-white focus:shadow-emerlad-500'
           disabled={loading}
          />
<button
  type="submit"
  disabled={loading || !message.trim()}
  className="
    shrink-0 w-12 h-12
    bg-gradient-to-r from-emerald-400 to-teal-500
    hover:from-emerald-500 hover:to-teal-600
    text-white
    rounded-xl
    flex items-center justify-center
    transition-all duration-200
    shadow-md hover:shadow-lg
    active:scale-95
    disabled:opacity-50 disabled:cursor-not-allowed
  "
>
  <Send className="w-5 h-5" strokeWidth={2} />
</button>
        </form>
      </div>


    </div>
  )
}

export default ChatInterface