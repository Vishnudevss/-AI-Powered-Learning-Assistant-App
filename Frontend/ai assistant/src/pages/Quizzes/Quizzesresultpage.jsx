import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import quizService from '../../services/quizService';
import PageHeader from '../../components/common/PageHeader';
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';
import { ArrowLeft, CheckCircle2, XCircle, Trophy, Target, BookOpen } from 'lucide-react';

const QuizzesResultPage = () => {
  const { quizid } = useParams();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const data = await quizService.getQuizResults(quizid);
        setResults(data);
        console.log("quizresult=", data);
      } catch (error) {
        toast.error("Failed to fetch quiz results");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [quizid]);

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <Spinner />
      </div>
    );
  }

  if (!results || !results.data) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <div className='text-center'>
          <p className='text-slate-600 text-lg'>Quiz results not found</p>
        </div>
      </div>
    );
  }

  const { data: { quiz, results: detailedResults } } = results;
  const score = quiz.score;
  const totalQuestions = detailedResults.length;
  const correctAnswers = detailedResults.filter(r => r.isCorrect).length;
  const incorrectAnswers = totalQuestions - correctAnswers;

  const getScoreColor = (score) => {
    if (score >= 80) return "from-emerald-500 to-teal-500";
    if (score >= 60) return "from-amber-500 to-orange-500";
    return "from-rose-500 to-red-500";
  };

  const getScoreMessage = (score) => {
    if (score >= 90) return "Outstanding!";
    if (score >= 80) return "Great Job!";
    if (score >= 60) return "Good Work!";
    if (score >= 40) return "Not Bad!";
    return "Keep Practicing";
  };

  return (
    <div className='max-w-4xl mx-auto px-4 py-6'>
      {/* Back Button */}
      <div className='mb-6'>
        <Link
          to={`/documents/${quiz.document._id}`}
          className='inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors'
        >
          <ArrowLeft className='w-4 h-4' strokeWidth={2} />
          Back to Documents
        </Link>
      </div>

      <PageHeader title={`${quiz.title || "Quiz"} Results`} />

      {/* Score Card */}
      <div className='bg-white border border-slate-200 rounded-2xl p-10 mt-6 text-center'>
        <div className='flex flex-col items-center'>
          {/* Trophy Icon */}
          <div className='w-18 h-18 bg-emerald-100 rounded-2xl flex items-center justify-center mb-4'>
            <Trophy className='w-10 h-10 text-emerald-600' strokeWidth={2} />
          </div>

          {/* Score */}
          <div className='mb-4'>
            <p className='text-sm font-medium text-slate-900 mb-1'>
              YOUR SCORE
            </p>
            <div className={`inline-block text-6xl font-bold bg-gradient-to-r ${getScoreColor(score)} bg-clip-text text-transparent mb-2`}>
              {score}%
            </div>
            <p className='text-lg text-slate-600'>
              {getScoreMessage(score)}
            </p>
          </div>

          {/* Stats */}
          <div className='flex items-center justify-center gap-4 pt-4 border-t border-slate-100 w-full max-w-md mx-auto'>
            <div className='flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl'>
              <Target className='w-4 h-4 text-slate-600' strokeWidth={2} />
              <span className='text-sm font-semibold text-slate-700'>
                {totalQuestions} Total
              </span>
            </div>

            <div className='flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl'>
              <CheckCircle2 className='w-4 h-4 text-emerald-600' strokeWidth={2} />
              <span className='text-sm font-semibold text-emerald-700'>
                {correctAnswers} Correct
              </span>
            </div>

            <div className='flex items-center gap-2 px-4 py-2 bg-rose-50 border border-rose-200 rounded-xl'>
              <XCircle className='w-4 h-4 text-rose-600' strokeWidth={2} />
              <span className='text-sm font-semibold text-rose-700'>
                {incorrectAnswers} Incorrect
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Question Review Section */}
      <div className="mt-10">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <BookOpen className="w-5 h-5 text-slate-600" strokeWidth={2} />
          <h3 className="text-lg font-semibold text-slate-800">Detailed Review</h3>
        </div>

        {/* Questions List */}
        <div className="space-y-8">
          {detailedResults.map((result, index) => {
            const userAnswerIndex = result.options.findIndex(opt => opt === result.selectedAnswer);

            const correctAnswerIndex = result.correctAnswer
              ? parseInt(result.correctAnswer.replace("O", "")) - 1
              : -1;

            const isCorrect = result.isCorrect;

            return (
              <div key={`question-${index}`} className="bg-white border border-slate-200 rounded-xl p-6">
                {/* Question Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="inline-flex items-center px-3 py-1 bg-slate-100 rounded-full mb-3">
                      <span className="text-xs font-semibold text-slate-600">
                        Question {index + 1}
                      </span>
                    </div>
                    <h4 className="text-base font-semibold text-slate-800 leading-relaxed">
                      {result.question}
                    </h4>
                  </div>
                  <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ml-4 ${isCorrect
                      ? "bg-emerald-50 border-2 border-emerald-200"
                      : "bg-rose-50 border-2 border-rose-200"
                    }`}>
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" strokeWidth={2.5} />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600" strokeWidth={2.5} />
                    )}
                  </div>
                </div>

                {/* Options */}
                <div className="space-y-2 mb-4">
                  {result.options.map((option, optionIndex) => {
                    const isCorrectOption = optionIndex === correctAnswerIndex;
                    const isUserAnswer = optionIndex === userAnswerIndex;
                    const isWrongAnswer = isUserAnswer && !isCorrect;

                    return (
                      <div
                        key={`q${index}-opt${optionIndex}`}
                        className={`relative px-4 py-3 rounded-lg border-2 transition-all ${isCorrectOption
                            ? "bg-emerald-50 border-emerald-300"
                            : isWrongAnswer
                              ? "bg-rose-50 border-rose-300"
                              : "bg-white border-slate-200"
                          }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${isCorrectOption
                              ? "text-emerald-700 font-medium"
                              : isWrongAnswer
                                ? "text-rose-700 font-medium"
                                : "text-slate-600"
                            }`}>
                            {option}
                          </span>
                          <div className="flex items-center gap-2">
                            {isCorrectOption && (
                              <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                                <CheckCircle2 className="w-4 h-4" strokeWidth={2.5} />
                                Correct
                              </span>
                            )}
                            {isWrongAnswer && (
                              <span className="flex items-center gap-1 text-xs font-medium text-rose-600">
                                <XCircle className="w-4 h-4" strokeWidth={2.5} />
                                Your Answer
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Explanation */}
                {result.explanation && (
                  <div key={`exp-${index}`} className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex gap-3">
                      <div className="shrink-0">
                        <BookOpen className="w-4 h-4 text-slate-500" strokeWidth={2} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                          Explanation
                        </p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {result.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    <div className='mt-8 flex justify-center'>
  <Link to={`/documents/${quiz.document._id}`}>
    <button className='inline-flex items-center gap-2 px-6 py-3 border-2 border-emerald-500 text-emerald-600 text-sm font-medium rounded-lg hover:bg-emerald-500 hover:text-white transition-all duration-200'>
      <ArrowLeft className='w-4 h-4' strokeWidth={2.5} />
      Return to Document
    </button>
  </Link>
</div>

    </div>
  );
};

export default QuizzesResultPage;