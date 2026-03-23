import React from 'react'
import { Link } from 'react-router-dom'
import { Play, BarChart2, Trash2, Award } from "lucide-react"
import moment from 'moment'

const QuizCard = ({ quiz, onDelete }) => {
    return (
        <div className="
            relative bg-white 
            border border-emerald-200 
            rounded-2xl p-6 
            shadow-sm hover:shadow-md
            transition-all duration-200
        ">

            {/* Delete button */}
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete(quiz)
                }}
                className="
                    absolute right-4 top-4 
                    text-slate-400 hover:text-red-500 
                    transition
                "
            >
                <Trash2 className="w-4 h-4" strokeWidth={2} />
            </button>

            <div className="flex flex-col h-full">

                {/* Score Badge */}
                <div className="mb-4">
                    <div className="
                        inline-flex items-center gap-2 
                        bg-emerald-50 
                        border border-emerald-200 
                        rounded-full px-3 py-1
                    ">
                        <Award className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs font-medium text-emerald-700">
                            Score: {quiz?.score || 0}
                        </span>
                    </div>
                </div>

                {/* Title */}
                <div className="mb-3">
                    <h3 className="
                        text-lg font-semibold text-slate-800 
                        leading-snug mb-1 line-clamp-2
                    ">
                        {quiz.title || `Quiz-${moment(quiz.createdAt).format("MMM D, YYYY")}`}
                    </h3>

                    <p className="text-xs text-slate-500">
                        CREATED {moment(quiz.createdAt).format("MMM D, YYYY").toUpperCase()}
                    </p>
                </div>

                {/* Questions */}
                <div className="mb-5">
                    <span className="
                        px-3 py-1 text-xs font-medium 
                        bg-slate-100 text-slate-600 
                        rounded-md
                    ">
                        {quiz.questions?.length || 0}{" "}
                        {(quiz.questions?.length || 0) === 1 ? "Question" : "Questions"}
                    </span>
                </div>

                {/* Button */}
                <div className="mt-auto">
                    {quiz?.userAnswers?.length > 0 ? (
                        <Link to={`/quizzes/${quiz._id}/results`} className="block">
                            <button className="
                                w-full flex items-center justify-center gap-2
                                py-2.5 rounded-lg
                                bg-slate-100 hover:bg-slate-200
                                text-slate-700
                                transition
                            ">
                                <BarChart2 className="w-4 h-4" />
                                <span className="text-sm font-medium">
                                    View Results
                                </span>
                            </button>
                        </Link>
                    ) : (
                        <Link to={`/quizzes/${quiz._id}`} className="block">
                            <button className="
                                w-full flex items-center justify-center gap-2
                                py-2.5 rounded-lg
                                bg-emerald-500 hover:bg-emerald-600
                                text-white
                                shadow-sm
                                transition
                            ">
                                <Play className="w-4 h-4" />
                                <span className="text-sm font-medium">
                                    Start Quiz
                                </span>
                            </button>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
}

export default QuizCard