import React from 'react';
import { useNavigate } from "react-router-dom";
import { BookOpen, Sparkles, TrendingUp } from 'lucide-react';
import moment from "moment";

const FlashcardSetCard = ({ flashcardSet }) => {
  const navigate = useNavigate();

  const handleStudyNow = () => {
    navigate(`/documents/${flashcardSet.documentId._id}/flashcards`);
  };

  const reviewedCount = flashcardSet.cards.filter(card => card.lastReviewed).length;
  const totalCards = flashcardSet.cards.length;
  const progressPercentage = totalCards > 0 
    ? Math.round((reviewedCount / totalCards) * 100) 
    : 0;

  return (
    <div
      onClick={handleStudyNow}
      className="
        group relative bg-white/90 backdrop-blur
        border border-slate-200/70 
        rounded-2xl p-6 
        cursor-pointer 
        shadow-sm hover:shadow-xl
        hover:-translate-y-1 
        hover:border-emerald-300
        transition-all duration-300
        flex flex-col h-full
      "
    >

      {/* Top Section */}
      <div className="flex items-start gap-4 mb-5">

        {/* Icon */}
        <div className="
          shrink-0 w-11 h-11 
          bg-gradient-to-br from-emerald-100 to-emerald-50
          rounded-xl flex items-center justify-center
          group-hover:scale-105 transition
        ">
          <BookOpen className="w-5 h-5 text-emerald-600" />
        </div>

        {/* Title */}
        <div className="flex-1 min-w-0">
          <h3 className="
            text-base font-semibold text-slate-800 
            leading-snug line-clamp-2
          ">
            {flashcardSet?.documentId?.title}
          </h3>

          <p className="text-xs text-slate-500 mt-1">
            Created {moment(flashcardSet.createdAt).fromNow()}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between mb-5">

        {/* Card Count */}
        <span className="
          px-3 py-1 text-xs font-medium 
          bg-slate-100 text-slate-600 
          rounded-full
        ">
          {totalCards} {totalCards === 1 ? "Card" : "Cards"}
        </span>

        {/* Progress Badge */}
        {reviewedCount > 0 && (
          <div className="
            flex items-center gap-1.5 
            px-3 py-1 rounded-full 
            bg-emerald-50 text-emerald-600
          ">
            <TrendingUp className="w-3.5 h-3.5" />
            <span className="text-xs font-semibold">
              {progressPercentage}%
            </span>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {totalCards > 0 && (
        <div className="mb-5">

          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-500">Progress</span>
            <span className="text-slate-600 font-medium">
              {reviewedCount}/{totalCards}
            </span>
          </div>

          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="
                h-full rounded-full 
                bg-gradient-to-r from-emerald-500 to-teal-400
                transition-all duration-500 ease-out
              "
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

        </div>
      )}

      {/* Button */}
      <div className="mt-auto pt-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleStudyNow();
          }}
          className="
            w-full flex items-center justify-center gap-2 
            py-2.5 rounded-xl 
            bg-emerald-500 hover:bg-emerald-600
            text-white text-sm font-medium
            shadow-sm hover:shadow-md
            transition-all duration-200
          "
        >
          <Sparkles className="w-4 h-4" />
          Study Now
        </button>
      </div>

    </div>
  );
};

export default FlashcardSetCard;