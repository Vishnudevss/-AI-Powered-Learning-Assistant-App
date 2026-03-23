import React from 'react'
import {BrowserRouter as Router,Routes,Route,Navigate} from "react-router-dom"
import Loginpage from './pages/Auth/Loginpage';
import Registerpage from './pages/Auth/Registerpage';
import Notfoundpage from './pages/Notfoundpage';
import Dashboard from './pages/Dashboard/Dashboard';
import DocumentList from './pages/Document/DocumentList';
import DocumentDetailpage from './pages/Document/DocumentDetailpage';
import FlashcardList from './pages/Flashcard/FlashcardList';
import Flashcardpage from './pages/Flashcard/Flashcardpage';
import Quizzestakepage from './pages/Quizzes/Quizzestakepage';
import Quizzesresultpage from './pages/Quizzes/Quizzesresultpage';
import Profile from './pages/Profile/Profile';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { useAuth } from './context/Authcontext';

const App = () => {
  
  const{isAuthenticated,isLoading}=useAuth();
  

  if (isLoading) {
    return (<div>
        <p>Loading.......</p>
    </div>)
  }

  return(

      <Router>
        <Routes>
           <Route path="/" 
            element={isAuthenticated? <Navigate to="/dashboard" replace/>: <Navigate to="/login" replace/>}
           />
           <Route path="/login" element={<Loginpage/>} />
           <Route path="/register" element={<Registerpage/>} />
          
            {/*Protected Routes*/}
            <Route element={<ProtectedRoute/>}>
             <Route path="/dashboard" element={<Dashboard/>} />
             <Route path="/documents" element={<DocumentList/>} />
             <Route path="/documents/:id" element={<DocumentDetailpage/>} />
             <Route path="/flashcards" element={<FlashcardList/>} />
             <Route path="/documents/:id/flashcards" element={<Flashcardpage/>} />
             <Route path="/quizzes/:quizid" element={<Quizzestakepage/>} />
             <Route path="/quizzes/:quizid/results" element={<Quizzesresultpage/>} />
             <Route path="/profile" element={<Profile/>} />
  
  
            </Route>


           <Route path="*" element={<Notfoundpage/>} />
        </Routes>
      </Router>
  )

}

export default App