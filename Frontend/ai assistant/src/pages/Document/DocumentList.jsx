import React, { useState, useEffect } from 'react';
import { Plus, Upload, Trash2, FileText, X } from 'lucide-react';
import toast from 'react-hot-toast';

import documentService from "../../services/documentService"
import Spinner from '../../components/common/Spinner';
import Button from '../../components/common/Button';
import DocumentCard from '../../components/document/DocumentCard';


const DocumentList = () => {

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  //state for upload model
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploading, setUploading] = useState(false);

  //delete
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);

  const fetchDocuments = async () => {
    try {
      const data = await documentService.getDocuments();
      console.log("data=", data);
      setDocuments(data.data);
    } catch (error) {
      toast.error("Failed to fetch documents");
      console.error(error)
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadFile(file);
      setUploadTitle(file.name.replace(/\.[^/.]+$/, ""));
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadFile || !uploadTitle) {
      toast.error("please provide a title and select a file");
      return;
    }
    setUploading(true);
    const formData = new FormData();
    formData.append("file", uploadFile);
    formData.append("title", uploadTitle);

    try {
      await documentService.uploadDocument(formData);
      toast.success("Document uploaded successfully!!");
      setIsUploadModalOpen(false);
      setUploadFile(null);
      setUploadTitle("");
      setLoading(true);
      fetchDocuments();
    } catch (error) {
      toast.error(error.message || "upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteRequest = (doc) => {
    setSelectedDoc(doc);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedDoc) return;
    setDeleting(true);
    try {
      await documentService.deleteDocument(selectedDoc._id);
      toast.success(`${selectedDoc.title} deleted.`);
      setIsDeleteModalOpen(false);
      setSelectedDoc(null);
      setDocuments(documents.filter((d) => d._id !== selectedDoc._id));
    } catch (error) {
      toast.error(error.message || "failed to delete document");
    } finally {
      setDeleting(false);
    }
  }

  const renderContent = () => {
    if (loading) {
      return (
        <div>
          <Spinner />
        </div>
      )
    }

    if (documents.length === 0) {
      return (
        <div className="flex items-center justify-center min-h-100">
          <div className="text-center max-w-md">

            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-100 mb-6">
              <FileText
                className="w-10 h-10 text-slate-400"
                strokeWidth={1.5}
              />
            </div>

            <h3 className="text-xl font-medium text-slate-900 tracking-tight mb-2">
              No Documents Yet
            </h3>

            <p className="text-sm text-slate-500 mb-6">
              Get started by uploading your first PDF document to begin learning
            </p>

            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg
          bg-linear-to-r from-emerald-500 to-teal-500
          text-white font-medium shadow-lg shadow-emerald-500/20
          hover:opacity-90 transition"
            >
              <Plus className="w-5 h-5" strokeWidth={2.5} />
              Upload Document
            </button>

          </div>
        </div>
      );
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {documents.map((doc) => {
          return (
            <DocumentCard
              key={doc._id}
              document={doc}
              onDelete={handleDeleteRequest}
            />
          );
        })}
      </div>
    );





  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      <div className="max-w-7xl mx-auto">

        <div className="space-y-6">

          {/* Header */}
          <div className="flex items-center justify-between">

            <div>
              <h1 className="text-2xl font-semibold text-slate-800">
                My Documents
              </h1>

              <p className="text-sm text-slate-500 mt-1">
                Manage and organize your learning materials
              </p>
            </div>

            {documents.length > 0 && (
              <Button
                onClick={() => setIsUploadModalOpen(true)}
                className="flex items-center gap-2"
              >
                <Plus strokeWidth={2.5} />
                Upload Document
              </Button>
            )}

          </div>

          {/* Content */}
          {renderContent()}


          {/* File Upload Modal */}
          {isUploadModalOpen && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">

            <div className="bg-white rounded-2xl w-full max-w-lg p-7 relative shadow-2xl animate-[fadeIn_.25s_ease]">

              {/* Close button */}
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-slate-800">
                  Upload New Document
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Add a PDF document to your learning library
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleUpload} className="space-y-6">

                {/* Title Input */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Document Title
                  </label>

                  <input
                    type="text"
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    required
                    placeholder="e.g. React Interview Prep"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl
          focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500
          text-slate-700 placeholder:text-slate-400 transition"
                  />
                </div>

                {/* File Upload Area */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    PDF File
                  </label>

                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".pdf"
                  />

                  <label
                    htmlFor="file-upload"
                    className={`flex flex-col items-center justify-center gap-3
          border-2 border-dashed rounded-xl p-7 text-center cursor-pointer
          transition-all duration-200

          ${uploadFile
                        ? "border-emerald-300 bg-emerald-50"
                        : "border-slate-200 hover:border-emerald-300 hover:bg-slate-50"
                      }`}
                  >

                    <div
                      className={`p-3 rounded-full transition
            ${uploadFile ? "bg-emerald-100" : "bg-slate-100"}
            `}
                    >
                      <div className="p-4 rounded-full bg-emerald-100">
                        <Upload className="w-5 h-5 text-emerald-600" />
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-slate-700">
                        {uploadFile ? (
                          <span className="font-medium text-emerald-600">
                            {uploadFile.name}
                          </span>
                        ) : (
                          <>
                            <span className="font-medium text-emerald-600">
                              Click to upload
                            </span>
                            <span className="text-slate-500"> or drag & drop</span>
                          </>
                        )}
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        PDF up to 10MB
                      </p>
                    </div>

                  </label>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-2">

                  <button
                    type="button"
                    onClick={() => setIsUploadModalOpen(false)}
                    disabled={uploading}
                    className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl
          text-slate-600 font-medium text-sm
          hover:bg-slate-50 transition disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={uploading}
                    className="flex-1 px-4 py-2.5 rounded-xl
          bg-gradient-to-r from-emerald-500 to-teal-500
          text-white font-medium text-sm
          hover:opacity-90 transition
          disabled:opacity-50
          flex items-center justify-center"
                  >

                    {uploading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Uploading...
                      </span>
                    ) : (
                      "Upload"
                    )}

                  </button>

                </div>

              </form>

            </div>
          </div>}





          {isDeleteModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4
  bg-black/40 backdrop-blur-sm">

              {/* Modal */}
              <div
                className="relative w-full max-w-md bg-white rounded-2xl p-7
      shadow-2xl border border-slate-100
      transform transition-all duration-300 scale-100"
              >

                {/* Close Button */}
                <button
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-700
        transition-colors"
                >
                  <X className="w-5 h-5" strokeWidth={2} />
                </button>

                {/* Header */}
                <div className="flex flex-col items-center text-center">

                  {/* Warning Icon */}
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center
          bg-red-100 shadow-inner mb-4"
                  >
                    <Trash2
                      className="w-8 h-8 text-red-600"
                      strokeWidth={2}
                    />
                  </div>

                  <h2 className="text-xl font-semibold text-slate-800">
                    Delete Document
                  </h2>


                </div>

                {/* Content */}
                <div className="mt-5 text-center space-y-3">

                  {/* Question */}
                  <p className="text-sm text-slate-600">
                    Are you sure you want to delete this document?
                  </p>

                  <div className="inline-block text-sm font-semibold text-red-700 bg-red-50 px-3 py-1.5 rounded-md border border-red-100">
                    {selectedDoc?.title}
                  </div>


                  <p className="text-xs text-slate-500">
                    This action cannot be undone.
                  </p>

                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-7">

                  {/* Cancel */}
                  <button
                    onClick={() => setIsDeleteModalOpen(false)}
                    disabled={deleting}
                    className="flex-1 py-2.5 rounded-lg border border-slate-200
          text-slate-700 font-medium
          hover:bg-slate-100 transition
          disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Cancel
                  </button>

                  {/* Delete */}
                  <button
                    onClick={handleConfirmDelete}
                    disabled={deleting}
                    className="flex-1 py-2.5 rounded-lg
          bg-red-600 text-white font-medium
          hover:bg-red-700 active:scale-95
          transition-all
          flex items-center justify-center gap-2
          disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {deleting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Deleting
                      </>
                    ) : (
                      "Delete"
                    )}
                  </button>

                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default DocumentList