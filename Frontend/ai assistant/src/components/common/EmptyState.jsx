import React from 'react'
import { FileText, Plus } from "lucide-react";

const EmptyState = ({ onActionClick, title, description, buttonText }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      {/* Icon Container */}
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-slate-100 mb-4">
        <FileText className="w-8 h-8 text-slate-400" strokeWidth={2} />
      </div>
      
      {/* Title */}
      <h3 className="text-lg font-semibold text-slate-900 mb-2">
        {title || "No Quizzes Yet"}
      </h3>
      
      {/* Description */}
      <p className="text-sm text-slate-500 mb-8 max-w-sm leading-relaxed">
        {description || "Generate a quiz from your document to test your knowledge."}
      </p>
      
      {/* Button */}
      {buttonText && onActionClick && (
        <button
          onClick={onActionClick}
          className="relative inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white text-sm font-medium rounded-lg overflow-hidden hover:bg-emerald-600 transition-colors group"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Plus className="w-4 h-4" strokeWidth={2.5} />
            {buttonText}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        </button>
      )}
    </div>
  );
};

export default EmptyState;