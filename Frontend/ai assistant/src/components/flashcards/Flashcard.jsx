import React, { useState } from "react";
import { Star, RotateCcw } from "lucide-react";

const Flashcard = ({ flashcard, onToggleStar }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div
      className="flex justify-center items-center py-10"
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative w-[720px] h-[300px] transition-transform duration-500 transform-gpu cursor-pointer"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
        onClick={handleFlip}
      >
        {/* FRONT SIDE */}
        <div
          className="absolute w-full h-full bg-white border border-slate-200 rounded-2xl shadow-sm p-8 flex flex-col justify-between"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {/* TOP */}
          <div className="flex justify-between items-center">
            <div className="bg-slate-100 text-[11px] text-slate-600 rounded px-3 py-1 uppercase font-medium">
              {flashcard?.difficulty}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleStar(flashcard._id);
              }}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
                flashcard.isStarted
                  ? "bg-gradient-to-br from-amber-400 to-yellow-500 text-white shadow-lg shadow-amber-500/25"
                  : "bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-amber-500"
              }`}
            >
              <Star
                size={18}
                strokeWidth={2}
                fill={flashcard.isStarted ? "currentColor" : "none"}
              />
            </button>
          </div>

          {/* QUESTION */}
          <div className="flex-1 flex items-center justify-center text-center px-6">
            <p className="text-lg font-semibold text-slate-800 leading-relaxed">
              {flashcard.question}
            </p>
          </div>

          {/* FLIP */}
          <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
            <RotateCcw size={16} strokeWidth={2} />
            <span>Click to reveal answer</span>
          </div>
        </div>

        {/* BACK SIDE */}
        <div
          className="absolute w-full h-full rounded-2xl p-8 flex flex-col justify-between text-white shadow-xl"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background: "linear-gradient(135deg,#10b981,#059669)",
          }}
        >
          {/* STAR */}
          <div className="flex justify-end">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleStar(flashcard._id);
              }}
              className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/20 hover:bg-white/30 transition"
            >
              <Star
                size={18}
                strokeWidth={2}
                fill={flashcard.isStarted ? "white" : "none"}
              />
            </button>
          </div>

          {/* ANSWER */}
          <div className="flex-1 flex items-center justify-center text-center px-6">
            <p className="text-lg font-semibold leading-relaxed">
              {flashcard.answer}
            </p>
          </div>

          {/* FLIP BACK */}
          <div className="flex items-center justify-center gap-2 text-sm text-white/80">
            <RotateCcw size={16} strokeWidth={2} />
            <span>Click to see question</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;