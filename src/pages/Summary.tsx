import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { mockSummaries } from '../data/mockData';
import { ChevronDown, ChevronUp, RefreshCw, Download, BookOpen } from 'lucide-react';

const Summary: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(mockSummaries[0]?.id || null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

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
    <DashboardLayout title="AI Summaries">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="space-y-6"
      >
        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                📄 Chapter-wise Summaries
              </h2>
              <p className="text-blue-100">
                AI-generated summaries for quick revision
              </p>
            </div>
            <BookOpen className="w-16 h-16 text-white opacity-20 hidden md:block" />
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="flex gap-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 border-2 border-primary-500 text-primary-600 dark:text-primary-400 rounded-lg font-medium hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors">
            <RefreshCw className="w-4 h-4" />
            <span>Regenerate All</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </motion.div>

        {/* Summaries List */}
        <motion.div variants={containerVariants} className="space-y-4">
          {mockSummaries.map((summary) => {
            const isExpanded = expandedId === summary.id;
            return (
              <motion.div
                key={summary.id}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border-2 border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-600 transition-all"
              >
                {/* Header */}
                <button
                  onClick={() => toggleExpand(summary.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {summary.chapter}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Generated on {new Date(summary.generatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Regenerate"
                    >
                      <RefreshCw className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    )}
                  </div>
                </button>

                {/* Content */}
                <motion.div
                  initial={false}
                  animate={{
                    height: isExpanded ? 'auto' : 0,
                    opacity: isExpanded ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-2">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-lg p-6">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {summary.content}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Empty State (if no summaries) */}
        {mockSummaries.length === 0 && (
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center"
          >
            <BookOpen className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              No Summaries Yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Upload a PDF to generate AI-powered summaries
            </p>
            <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg font-medium hover:shadow-lg transition-all">
              Upload PDF
            </button>
          </motion.div>
        )}
      </motion.div>
    </DashboardLayout>
  );
};

export default Summary;
