import React from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Trash2, BookOpen, BrainCircuit, Clock } from "lucide-react";
import moment from "moment";

const formatFileSize = (bytes) => {
  if (bytes === undefined || bytes === null) return "N/A";

  const units = ["B", "KB", "MB", "GB", "TB"];
  let size = bytes;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }

  return `${size.toFixed(1)} ${units[unitIndex]}`;
};

const DocumentCard = ({ document, onDelete }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/documents/${document._id}`);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(document);
  };

  return (
    <div
      onClick={handleNavigate}
      className="group bg-white border border-slate-200 rounded-xl p-5 cursor-pointer
      shadow-sm hover:shadow-xl hover:-translate-y-1
      transition-all duration-300 ease-in-out
      flex flex-col justify-between w-full"
    >
      {/* Top Section */}
      <div>
        <div className="flex items-start justify-between mb-4">

          {/* Icon */}
          <div
            className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center
            shadow-sm transition-all duration-300
            group-hover:bg-emerald-600 group-hover:scale-110"
          >
            <FileText className="w-6 h-6 text-white" />
          </div>

          {/* Delete */}
          <button
            onClick={handleDelete}
            className="text-slate-400 hover:text-red-500 transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>

        </div>

        {/* Title */}
        <h3
          className="text-base font-semibold text-slate-800 truncate mb-1"
          title={document.title}
        >
          {document.title}
        </h3>

        {/* File Size */}
        <p className="text-sm text-slate-500 mb-4">
          {formatFileSize(document.fileSize)}
        </p>

        {/* Stats */}
        <div className="flex gap-2 flex-wrap">

          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-purple-50 text-purple-700 px-3 py-1.5 rounded-full">
            <BookOpen className="w-3.5 h-3.5" />
            {document.flashcardCount} Flashcards
          </span>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full">
            <BrainCircuit className="w-3.5 h-3.5" />
            {document.quizCount} Quizzes
          </span>

        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center text-xs text-slate-800 mt-5 pt-3 border-t border-slate-100">
        <Clock className="w-3.5 h-3.5 mr-1.5" />
        Uploaded {moment(document.createdAt).fromNow()}
      </div>
    </div>
  );
};

export default DocumentCard;