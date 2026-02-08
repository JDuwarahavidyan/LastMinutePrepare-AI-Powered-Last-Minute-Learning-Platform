import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { mockFlashcards } from '../data/mockData';
import { Layers, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';

const Flashcards: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = mockFlashcards[currentIndex];

  const handleNext = () => {
    if (currentIndex < mockFlashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-300 dark:border-green-700';
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-yellow-300 dark:border-yellow-700';
      case 'hard':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-300 dark:border-red-700';
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700';
    }
  };

  return (
    <DashboardLayout title="Flashcards">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl md:rounded-2xl p-4 md:p-6 text-white mb-6 md:mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl md:text-2xl font-bold mb-1 md:mb-2">🗂 Interactive Flashcards</h2>
              <p className="text-sm md:text-base text-orange-100">
                Card {currentIndex + 1} of {mockFlashcards.length}
              </p>
            </div>
            <Layers className="w-12 h-12 md:w-16 md:h-16 text-white opacity-20 hidden sm:block" />
          </div>

          {/* Progress Bar */}
          <div className="mt-4 w-full bg-white/20 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${((currentIndex + 1) / mockFlashcards.length) * 100}%`,
              }}
              transition={{ duration: 0.3 }}
              className="bg-white h-2 rounded-full"
            ></motion.div>
          </div>
        </motion.div>

        {/* Flashcard */}
        <div className="relative mb-6 md:mb-8" style={{ perspective: '1000px' }}>
          <div
            key={currentIndex}
            onClick={handleFlip}
            className="flashcard-container relative w-full h-80 md:h-96 cursor-pointer"
            style={{ 
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
            }}
          >
            {/* Front of Card (Question) */}
            <div
              className="flashcard-face absolute inset-0 bg-white dark:bg-gray-800 rounded-xl md:rounded-2xl shadow-2xl p-6 md:p-12 flex flex-col items-center justify-center border-2 border-transparent dark:border-gray-700"
            >
                <div
                  className={`absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-semibold border-2 ${getDifficultyColor(
                    currentCard.difficulty
                  )}`}
                >
                  {currentCard.difficulty.toUpperCase()}
                </div>

                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl">❓</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white text-center mb-4 px-4">
                  {currentCard.question}
                </h3>

                <div className="mt-8 flex items-center space-x-2 text-gray-500 dark:text-gray-400">
                  <RotateCw className="w-4 h-4" />
                  <span className="text-sm">Click to reveal answer</span>
                </div>
              </div>

              {/* Back of Card (Answer) */}
              <div
                className="flashcard-face absolute inset-0 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl md:rounded-2xl shadow-2xl p-6 md:p-12 flex flex-col items-center justify-center"
                style={{
                  transform: 'rotateY(180deg)',
                }}
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl">✅</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-4">
                  Answer
                </h3>

                <p className="text-lg md:text-xl text-white text-center leading-relaxed px-4">
                  {currentCard.answer}
                </p>

                <div className="mt-8 flex items-center space-x-2 text-white/80">
                  <RotateCw className="w-4 h-4" />
                  <span className="text-sm">Click to see question</span>
                </div>
              </div>
            </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
              currentIndex === 0
                ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                : 'bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary-500 hover:text-primary-600 dark:hover:border-primary-400 dark:hover:text-primary-400'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous</span>
          </motion.button>

          <div className="flex flex-col items-center">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {currentIndex + 1} / {mockFlashcards.length}
            </div>
            <div className="flex space-x-2">
              {mockFlashcards.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setIsFlipped(false);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 w-8'
                      : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            disabled={currentIndex === mockFlashcards.length - 1}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
              currentIndex === mockFlashcards.length - 1
                ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Study Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-transparent dark:border-gray-700"
        >
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">📚 Study Tips</h3>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <li className="flex items-start space-x-2">
              <span className="text-orange-500 font-bold">•</span>
              <span>Try to answer before flipping the card</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-orange-500 font-bold">•</span>
              <span>Review difficult cards multiple times</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-orange-500 font-bold">•</span>
              <span>Use spaced repetition for better retention</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Flashcards;
