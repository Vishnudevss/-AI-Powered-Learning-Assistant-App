import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react'
import quizService from '../../services/quizService'
import PageHeader from "../../components/common/PageHeader";
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';
import Button from '../../components/common/Button';

const QuizTakePage = () => {
  const { quizid } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const response = await quizService.getQuizById(quizid);
        setQuiz(response.data);
      } catch (error) {
        toast.error("Failed to fetch quiz");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [quizid]);

  const handleOptionChange = (questionId, optionIndex) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    setSubmitting(true);
    try {
      // Format answers as expected by the backend
      const formattedAnswers = Object.keys(selectedAnswers).map(questionId => {
        const questionIndex = quiz.questions.findIndex(q => q._id === questionId);
        const optionIndex = selectedAnswers[questionId];
        const selectedAnswer = quiz.questions[questionIndex].options[optionIndex];
        
        return {
          questionIndex: questionIndex,
          selectedAnswer: selectedAnswer
        };
      });
      
      await quizService.submitQuiz(quizid, formattedAnswers);
      toast.success("Quiz submitted successfully");
      navigate(`/quizzes/${quizid}/results`);
    } catch (error) {
      toast.error(error.message || "Failed to submit quiz");
      console.error("Submission error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <Spinner />
      </div>
    );
  }

  if (!quiz || quiz.questions.length === 0) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <div className='text-center'>
          <p className='text-slate-600 text-lg'>Quiz not found or has no questions</p>
        </div>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isAnswered = selectedAnswers.hasOwnProperty(currentQuestion._id);
  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <div className='max-w-4xl mx-auto px-4 py-6'>
      <PageHeader title={`${quiz.title || "React JS Study Guide"} - Quiz`} />

      {/* Progress Bar */}
      <div className='mb-8'>
        <div className='flex items-center justify-between mb-2'>
          <span className='text-sm font-medium text-slate-600'>
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </span>
          <span className='text-sm text-slate-500'>
            {answeredCount} answered
          </span>
        </div>
        <div className='relative h-2 bg-slate-100 rounded-full overflow-hidden'>
          <div 
            className='absolute inset-y-0 left-0 bg-emerald-500 rounded-full transition-all duration-500 ease-out'
            style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className='bg-white border border-slate-200 rounded-xl p-8 mb-8 shadow-sm'>
        <div className='mb-4'>
          <span className='text-sm font-semibold text-slate-500'>
            Question {currentQuestionIndex + 1}
          </span>
        </div>
        <h2 className='text-xl font-semibold text-slate-800 mb-6'>
          {currentQuestion.question}
        </h2>

        {/* Options */}
        <div className='space-y-3'>
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswers[currentQuestion._id] === index;
            return (
              <label
                key={index}
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion._id}`}
                  value={index}
                  checked={isSelected}
                  onChange={() => handleOptionChange(currentQuestion._id, index)}
                  className='sr-only'
                />
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  isSelected
                    ? 'border-emerald-500'
                    : 'border-slate-300'
                }`}>
                  {isSelected && (
                    <div className='w-2.5 h-2.5 bg-emerald-500 rounded-full' />
                  )}
                </div>
                <span className={`ml-3 text-sm ${
                  isSelected ? 'text-emerald-700 font-medium' : 'text-slate-700'
                }`}>
                  {option}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className='flex items-center justify-between'>
        <button
          onClick={handlePreviousQuestion}
          disabled={currentQuestionIndex === 0 || submitting}
          className='flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
        >
          <ChevronLeft className='w-4 h-4' strokeWidth={2} />
          Previous
        </button>

        {currentQuestionIndex === quiz.questions.length - 1 ? (
          <button
            onClick={handleSubmitQuiz}
            disabled={submitting}
            className='flex items-center gap-2 px-6 py-2 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {submitting ? (
              <>
                <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin' />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className='w-4 h-4' strokeWidth={2} />
                Submit Quiz
              </>
            )}
          </button>
        ) : (
          <button
            onClick={handleNextQuestion}
            disabled={submitting}
            className='flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
          >
            Next
            <ChevronRight className='w-4 h-4' strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Question Navigation Dots */}
      <div className='flex items-center justify-center gap-2 mt-8'>
        {quiz.questions.map((_, index) => {
          const isAnsweredQuestion = selectedAnswers.hasOwnProperty(quiz.questions[index]._id);
          const isCurrent = index === currentQuestionIndex;

          return (
            <button
              key={index}
              onClick={() => setCurrentQuestionIndex(index)}
              disabled={submitting}
              className={`w-8 h-8 text-xs font-medium rounded-full transition-all ${
                isCurrent
                  ? 'bg-emerald-500 text-white'
                  : isAnsweredQuestion
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuizTakePage;