import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Plus
} from "lucide-react";
import toast from 'react-hot-toast';

import flashcardService from '../../services/flashcardService';
import aiService from "../../services/aiService";
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import Modal from "../../components/common/Modal";
import Flashcard from '../../components/flashcards/Flashcard';

const Flashcardpage = () => {
  const { id: documentId } = useParams();

  const [flashcardSets, setFlashcardSets] = useState(null);
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchFlashcards = async () => {
    if (!documentId) return;

    setLoading(true);
    try {
      const response = await flashcardService.getFlashcardForDocument(documentId);
      setFlashcardSets(response.data?.[0] || null);
      setFlashcards(response.data?.[0]?.cards || []);
    } catch (error) {
      toast.error("Failed to fetch flashcards");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlashcards();
  }, [documentId]);

  const handleGenerateFlashcard = async () => {
    setGenerating(true);
    try {
      await aiService.generateFlashcards(documentId);
      toast.success("Flashcards generated");
      fetchFlashcards();
    } catch (error) {
      toast.error(error.message || "Failed to generate");
    } finally {
      setGenerating(false);
    }
  };

  const handleNextCard = () => {
    if (flashcards.length === 0) return;
    setCurrentCardIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrevCard = () => {
    if (flashcards.length === 0) return;
    setCurrentCardIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };




  const handleToggleStar = async (cardId) => {
    try {
      await flashcardService.toggleStar(cardId);

      setFlashcards((prev) =>
        prev.map((card) =>
          card._id === cardId
            ? { ...card, isStarred: !card.isStarred }
            : card
        )
      );
      toast.success("successfully toggled")
    } catch {
      toast.error("Failed to toggle star");
    }
  };







  
  const handleDeleteFlashcardSet = async () => {
    if (!flashcardSets?._id) return;

    setDeleting(true);
    try {
      await flashcardService.deleteFlashcard(flashcardSets._id);
      toast.success("Deleted successfully");
      setIsDeleteModalOpen(false);
      fetchFlashcards();
    } catch (error) {
      toast.error(error.message || "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center min-h-[50vh]">
          <Spinner />
        </div>
      );
    }

    if (flashcards.length === 0) {
      return (
        <div className="flex items-center justify-center min-h-[50vh]">
          <EmptyState
            title="No Flashcards Yet"
            description="Generate flashcards from your document to start learning"
            buttonText="Generate Flashcards"
            onActionClick={handleGenerateFlashcard}
          />
        </div>
      );
    }

    const currentCard = flashcards[currentCardIndex];

    return (
      <div className="flex flex-col items-center justify-start pt-4 pb-10">
        
        {/* Flashcard */}
        <div className="w-full max-w-xl mt-2">
          <Flashcard
            flashcard={currentCard}
            onToggleStar={handleToggleStar}
          />
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-6 mt-5">

          <button
            onClick={handlePrevCard}
            disabled={flashcards.length <= 1}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium 
                       text-emerald-600 bg-emerald-50 
                       rounded-lg border border-emerald-100
                       hover:bg-emerald-100 hover:text-emerald-700
                       transition-all duration-200
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} />
            Previous
          </button>

          <span className="text-sm text-slate-500 font-medium">
            {currentCardIndex + 1} / {flashcards.length}
          </span>

          <button
            onClick={handleNextCard}
            disabled={flashcards.length <= 1}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium 
                       text-white bg-emerald-500 
                       rounded-lg shadow-sm
                       hover:bg-emerald-600
                       transition-all duration-200
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight size={16} />
          </button>

        </div>
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-6">

      {/* Back Button */}
      <div className="mb-6">
        <Link
          to={`/documents/${documentId}`}
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-slate-600 transition"
        >
          <ArrowLeft size={16} />
          Back to Document
        </Link>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-700 tracking-tight">
          Flashcards
        </h1>

        {!loading && (
          flashcards.length > 0 ? (
            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition"
            >
              <Trash2 size={16} />
              Delete Set
            </button>
          ) : (
            <button
              onClick={handleGenerateFlashcard}
              disabled={generating}
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition disabled:opacity-50"
            >
              {generating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Plus size={16} />
                  Generate Flashcards
                </>
              )}
            </button>
          )
        )}
      </div>

      {/* Content */}
      <div className="mt-2">
        {renderContent()}
      </div>

      {/* Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Delete Flashcard Set"
      >
        <div className="space-y-6">
          <p className="text-slate-600 text-sm">
            Are you sure you want to delete all flashcards?
            <br />
            This action cannot be undone.
          </p>

          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800"
            >
              Cancel
            </button>

            <button
              onClick={handleDeleteFlashcardSet}
              disabled={deleting}
              className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Flashcardpage;