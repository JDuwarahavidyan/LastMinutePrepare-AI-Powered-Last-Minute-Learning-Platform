import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { mockDashboardStats } from '../data/mockData';
import { Project } from '../types';
import {
  FileText,
  Brain,
  Layers,
  Clock,
  Upload,
  Zap,
  BookOpen,
  TrendingUp,
  CheckCircle,
  X,
  Plus,
  FolderOpen,
  Calendar,
  Trash2,
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [showUploadSuccess, setShowUploadSuccess] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDescription, setNewProjectDescription] = useState('');

  // Mock projects data
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: 'Machine Learning Fundamentals',
      description: 'Introduction to ML concepts and algorithms',
      createdAt: '2026-01-25T10:00:00Z',
      userId: 'user1',
      filesCount: 5,
      lastModified: '2026-01-28T15:30:00Z',
    },
    {
      id: '2',
      name: 'Data Structures & Algorithms',
      description: 'DSA study materials for interviews',
      createdAt: '2026-01-20T09:00:00Z',
      userId: 'user1',
      filesCount: 8,
      lastModified: '2026-01-27T12:00:00Z',
    },
  ]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'];
      if (!allowedTypes.includes(file.type)) {
        alert('Invalid file type. Please upload PDF, DOC, DOCX, PPT, or PPTX files only.');
        event.target.value = '';
        return;
      }
      
      const maxSize = 50 * 1024 * 1024;
      if (file.size > maxSize) {
        alert('File size exceeds 50MB limit. Please upload a smaller file.');
        event.target.value = '';
        return;
      }
      
      setUploadedFile(file);
      setShowUploadSuccess(true);
      
      const timeoutId = setTimeout(() => {
        setShowUploadSuccess(false);
      }, 3000);
      
      event.target.value = '';
      
      return () => clearTimeout(timeoutId);
    }
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'project':
        setShowCreateModal(true);
        break;
      case 'quiz':
        navigate('/quiz');
        break;
      case 'flashcards':
        navigate('/flashcards');
        break;
      case 'chatbot':
        navigate('/chatbot');
        break;
    }
  };

  const handleCreateProject = () => {
    if (!newProjectName.trim()) return;
    
    const newProject: Project = {
      id: Date.now().toString(),
      name: newProjectName,
      description: newProjectDescription,
      createdAt: new Date().toISOString(),
      userId: 'user1',
      filesCount: 0,
      lastModified: new Date().toISOString(),
    };
    
    setProjects([newProject, ...projects]);
    setNewProjectName('');
    setNewProjectDescription('');
    setShowCreateModal(false);
  };

  const handleDeleteProject = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const stats = [
    {
      icon: FileText,
      label: 'Total PDFs',
      value: mockDashboardStats.totalPDFs,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Brain,
      label: 'Quizzes Generated',
      value: mockDashboardStats.quizzesGenerated,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Layers,
      label: 'Flashcards',
      value: mockDashboardStats.flashcardsCount,
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: Clock,
      label: 'Study Time',
      value: mockDashboardStats.studyTime,
      gradient: 'from-green-500 to-teal-500',
    },
  ];

  const recentActivity = [
    {
      id: 1,
      title: 'Machine Learning PDF uploaded',
      time: '2 hours ago',
      type: 'upload',
      icon: Upload,
    },
    {
      id: 2,
      title: 'Completed Quiz: Data Structures',
      time: '5 hours ago',
      type: 'quiz',
      icon: Brain,
    },
    {
      id: 3,
      title: 'Reviewed 20 flashcards',
      time: '1 day ago',
      type: 'flashcard',
      icon: Layers,
    },
    {
      id: 4,
      title: 'Generated summary for Algorithms',
      time: '2 days ago',
      type: 'summary',
      icon: FileText,
    },
  ];

  const quickActions = [
    {
      title: 'Create a New Project',
      description: 'Organize materials',
      icon: Plus,
      gradient: 'from-blue-500 to-cyan-500',
      action: 'project',
    },
    {
      title: 'Take a Quiz',
      description: 'Test your knowledge',
      icon: Brain,
      gradient: 'from-purple-500 to-pink-500',
      action: 'quiz',
    },
    {
      title: 'Study Flashcards',
      description: 'Quick revision',
      icon: Layers,
      gradient: 'from-orange-500 to-red-500',
      action: 'flashcards',
    },
    {
      title: 'Chat with AI',
      description: 'Get instant help',
      icon: Zap,
      gradient: 'from-green-500 to-teal-500',
      action: 'chatbot',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <DashboardLayout title="Dashboard">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="space-y-8"
      >
        {/* Welcome Banner */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl md:rounded-2xl p-6 md:p-8 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Welcome back, Student! 👋
              </h2>
              <p className="text-sm md:text-base text-blue-100">
                You're doing great! Keep up the momentum.
              </p>
            </div>
            <div className="hidden md:block">
              <BookOpen className="w-16 md:w-24 h-16 md:h-24 text-white opacity-20" />
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group"
              >
                <div
                  className="bg-white dark:bg-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md hover:shadow-xl transition-all border-2 border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-start justify-between mb-3 md:mb-4">
                    <div
                      className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${stat.gradient} rounded-lg md:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-green-500 dark:text-green-400" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300">{stat.label}</div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-3 md:mb-4">Quick Actions</h3>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.ppt,.pptx"
            className="hidden"
          />
          
          <AnimatePresence>
            {showUploadSuccess && uploadedFile && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg p-4 flex items-start gap-3"
              >
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-green-900 dark:text-green-200">File uploaded successfully!</p>
                  <p className="text-xs text-green-700 dark:text-green-300 mt-1">{uploadedFile.name}</p>
                </div>
                <button
                  onClick={() => setShowUploadSuccess(false)}
                  className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleQuickAction(action.action)}
                  className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg md:rounded-xl p-4 md:p-6 text-left hover:border-transparent hover:shadow-lg transition-all group"
                >
                  <div
                    className={`w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br ${action.gradient} rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                  <div className="text-sm md:text-base font-semibold text-gray-900 dark:text-white mb-1">
                    {action.title}
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300">
                    {action.description}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Section */}
        <motion.div variants={itemVariants}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  My Projects
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Organize your study materials by projects
                </p>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                <span>New Project</span>
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl">
                <FolderOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">No projects yet</p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="text-primary-600 dark:text-primary-400 font-semibold hover:underline"
                >
                  Create your first project
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.slice(0, 4).map((project) => (
                  <motion.div
                    key={project.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => navigate(`/projects/${project.id}`)}
                    className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary-500 dark:hover:border-primary-400 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                          <FolderOpen className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {project.name}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {project.filesCount} files
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteProject(project.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-all"
                      >
                        <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                      {project.description || 'No description'}
                    </p>
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                      <Calendar className="w-3 h-3 mr-1" />
                      {formatDate(project.lastModified)}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {projects.length > 4 && (
              <div className="mt-4 text-center">
                <button
                  onClick={() => navigate('/projects')}
                  className="text-primary-600 dark:text-primary-400 font-semibold hover:underline"
                >
                  View all {projects.length} projects →
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Recent Activity & Learning Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div variants={itemVariants}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {recentActivity.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div
                      key={activity.id}
                      className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {activity.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Learning Progress
              </h3>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Machine Learning
                    </span>
                    <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                      85%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2.5 rounded-full"
                      style={{ width: '85%' }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Data Structures
                    </span>
                    <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                      65%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2.5 rounded-full"
                      style={{ width: '65%' }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Algorithms
                    </span>
                    <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                      42%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-red-500 h-2.5 rounded-full"
                      style={{ width: '42%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Create Project Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full shadow-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Create New Project
                </h3>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    placeholder="e.g., Machine Learning"
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description (Optional)
                  </label>
                  <textarea
                    value={newProjectDescription}
                    onChange={(e) => setNewProjectDescription(e.target.value)}
                    placeholder="Brief description of your project"
                    rows={3}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none text-gray-900 dark:text-white resize-none"
                  />
                </div>

                <div className="flex space-x-3 pt-2">
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateProject}
                    disabled={!newProjectName.trim()}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg hover:shadow-lg transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Create Project
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};

export default Dashboard;
