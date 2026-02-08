import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import { UploadedFile } from '../types';
import {
  Upload,
  FileText,
  Trash2,
  CheckSquare,
  Square,
  Brain,
  Layers,
  MessageSquare,
  Loader2,
  ArrowLeft,
  Download,
} from 'lucide-react';

const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationType, setGenerationType] = useState<'summary' | 'quiz' | 'flashcard' | null>(null);
  
  // Mock project data - Replace with actual API call
  const project = {
    id: projectId,
    name: 'Machine Learning Fundamentals',
    description: 'Introduction to ML concepts and algorithms',
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    if (selectedFiles.length === 0) return;

    setIsUploading(true);

    // Simulate file upload
    const newFiles: UploadedFile[] = selectedFiles.map((file) => ({
      id: Date.now().toString() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString(),
      projectId: projectId!,
      selected: true,
    }));

    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setFiles([...files, ...newFiles]);
    setIsUploading(false);
    event.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length === 0) return;

    setIsUploading(true);

    const newFiles: UploadedFile[] = droppedFiles.map((file) => ({
      id: Date.now().toString() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString(),
      projectId: projectId!,
      selected: true,
    }));

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setFiles([...files, ...newFiles]);
    setIsUploading(false);
  };

  const toggleFileSelection = (fileId: string) => {
    setFiles(
      files.map((f) => (f.id === fileId ? { ...f, selected: !f.selected } : f))
    );
  };

  const selectAll = () => {
    setFiles(files.map((f) => ({ ...f, selected: true })));
  };

  const deselectAll = () => {
    setFiles(files.map((f) => ({ ...f, selected: false })));
  };

  const deleteFile = (fileId: string) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      setFiles(files.filter((f) => f.id !== fileId));
    }
  };

  const selectedFiles = files.filter((f) => f.selected);
  const canGenerate = selectedFiles.length > 0;

  const handleGenerate = async (type: 'summary' | 'quiz' | 'flashcard') => {
    if (!canGenerate) return;

    setIsGenerating(true);
    setGenerationType(type);

    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 3000));

    setIsGenerating(false);
    setGenerationType(null);

    // Navigate to the respective page
    const routes = {
      summary: '/summaries',
      quiz: '/quiz',
      flashcard: '/flashcards',
    };
    navigate(routes[type] + `?project=${projectId}`);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <DashboardLayout title={project.name}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/projects')}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Projects</span>
          </button>
        </div>

        {/* Project Info */}
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-6 text-white">
          <h1 className="text-3xl font-bold mb-2">{project.name}</h1>
          {project.description && (
            <p className="text-white/80">{project.description}</p>
          )}
          <div className="mt-4 flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>{files.length} files uploaded</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckSquare className="w-4 h-4" />
              <span>{selectedFiles.length} files selected</span>
            </div>
          </div>
        </div>

        {/* Upload Area */}
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-12 text-center cursor-pointer hover:border-primary-500 dark:hover:border-primary-500 transition-all bg-white dark:bg-gray-800"
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.ppt,.pptx"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {isUploading ? 'Uploading Files...' : 'Upload Study Materials'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Drag and drop files here, or click to browse
          </p>
          <p className="text-sm text-gray-500">
            Supports: PDF, DOC, DOCX, PPT, PPTX (Max 50MB per file)
          </p>
          {isUploading && (
            <div className="mt-4">
              <Loader2 className="w-8 h-8 text-primary-500 mx-auto animate-spin" />
            </div>
          )}
        </div>

        {/* Files List */}
        {files.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Uploaded Files ({files.length})
              </h3>
              <div className="flex space-x-2">
                <button
                  onClick={selectAll}
                  className="px-3 py-1.5 text-sm bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors"
                >
                  Select All
                </button>
                <button
                  onClick={deselectAll}
                  className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  Deselect All
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {files.map((file) => (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <button
                      onClick={() => toggleFileSelection(file.id)}
                      className="text-primary-500 hover:text-primary-600 transition-colors"
                    >
                      {file.selected ? (
                        <CheckSquare className="w-6 h-6" />
                      ) : (
                        <Square className="w-6 h-6" />
                      )}
                    </button>
                    <FileText className="w-10 h-10 text-blue-500 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {file.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {formatFileSize(file.size)} • Uploaded{' '}
                        {new Date(file.uploadedAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteFile(file.id)}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Generate Content Actions */}
        {files.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Generate Content
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Select files above and choose what to generate from them
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => handleGenerate('summary')}
                disabled={!canGenerate || isGenerating}
                className="flex flex-col items-center p-6 bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                <Brain className="w-12 h-12 mb-3" />
                <h4 className="font-bold text-lg mb-1">Generate Summaries</h4>
                <p className="text-sm text-white/80 text-center">
                  AI-powered chapter summaries
                </p>
                {isGenerating && generationType === 'summary' && (
                  <Loader2 className="w-6 h-6 mt-3 animate-spin" />
                )}
              </button>

              <button
                onClick={() => handleGenerate('quiz')}
                disabled={!canGenerate || isGenerating}
                className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                <FileText className="w-12 h-12 mb-3" />
                <h4 className="font-bold text-lg mb-1">Create Quiz</h4>
                <p className="text-sm text-white/80 text-center">
                  Practice with AI-generated questions
                </p>
                {isGenerating && generationType === 'quiz' && (
                  <Loader2 className="w-6 h-6 mt-3 animate-spin" />
                )}
              </button>

              <button
                onClick={() => handleGenerate('flashcard')}
                disabled={!canGenerate || isGenerating}
                className="flex flex-col items-center p-6 bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                <Layers className="w-12 h-12 mb-3" />
                <h4 className="font-bold text-lg mb-1">Make Flashcards</h4>
                <p className="text-sm text-white/80 text-center">
                  Quick revision flashcards
                </p>
                {isGenerating && generationType === 'flashcard' && (
                  <Loader2 className="w-6 h-6 mt-3 animate-spin" />
                )}
              </button>
            </div>

            {!canGenerate && (
              <p className="text-center text-sm text-red-500 mt-4">
                ⚠️ Please select at least one file to generate content
              </p>
            )}
          </div>
        )}

        {/* Quick Actions */}
        {files.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Quick Actions
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate(`/chatbot?project=${projectId}`)}
                disabled={files.length === 0}
                className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Chat with AI about these files</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                <Download className="w-5 h-5" />
                <span>Export All Content</span>
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </DashboardLayout>
  );
};

export default ProjectDetail;
