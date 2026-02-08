import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { mockQuiz } from '../data/mockData';
import { Brain, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);

  const question = mockQuiz.questions[currentQuestion];
  const isLastQuestion = currentQuestion === mockQuiz.questions.length - 1;
  const progress = ((currentQuestion + 1) / mockQuiz.questions.length) * 100;

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer === null) {
      setSelectedAnswer(index);
      if (index === question.correctAnswer) {
        setScore(score + 1);
      }
      setAnsweredQuestions([...answeredQuestions, currentQuestion]);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setShowResult(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions([]);
  };

  const getOptionStyle = (index: number) => {
    if (selectedAnswer === null) {
      return 'bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20';
    }
    if (index === question.correctAnswer) {
      return 'bg-green-50 dark:bg-green-900/30 border-2 border-green-500';
    }
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return 'bg-red-50 dark:bg-red-900/30 border-2 border-red-500';
    }
    return 'bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700';
  };

  if (showResult) {
    const percentage = (score / mockQuiz.questions.length) * 100;
    return (
      <DashboardLayout title="Quiz Results">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className={`w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center ${
                percentage >= 70
                  ? 'bg-gradient-to-br from-green-500 to-teal-500'
                  : percentage >= 50
                  ? 'bg-gradient-to-br from-yellow-500 to-orange-500'
                  : 'bg-gradient-to-br from-red-500 to-pink-500'
              }`}
            >
              <span className="text-5xl font-bold text-white">
                {Math.round(percentage)}%
              </span>
            </motion.div>

            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {percentage >= 70
                ? '🎉 Excellent Work!'
                : percentage >= 50
                ? '👍 Good Effort!'
                : '📚 Keep Practicing!'}
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              You scored {score} out of {mockQuiz.questions.length}
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <span className="text-gray-700 font-medium">Correct Answers</span>
                <span className="text-green-600 font-bold text-lg">{score}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                <span className="text-gray-700 font-medium">Wrong Answers</span>
                <span className="text-red-600 font-bold text-lg">
                  {mockQuiz.questions.length - score}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <span className="text-gray-700 font-medium">Accuracy</span>
                <span className="text-blue-600 font-bold text-lg">
                  {Math.round(percentage)}%
                </span>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={handleRestart}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg font-medium hover:shadow-lg transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Retry Quiz</span>
              </button>
              <button className="px-6 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all">
                View Answers
              </button>
            </div>
          </div>
        </motion.div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Smart Quiz">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold mb-1">{mockQuiz.title}</h2>
              <p className="text-purple-100">
                Question {currentQuestion + 1} of {mockQuiz.questions.length}
              </p>
            </div>
            <Brain className="w-16 h-16 text-white opacity-20 hidden md:block" />
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-white/20 rounded-full h-2.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="bg-white h-2.5 rounded-full"
            ></motion.div>
          </div>
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
          >
            {/* Question */}
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full text-white font-bold text-lg mb-4">
                {currentQuestion + 1}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {question.question}
              </h3>
            </div>

            {/* Options */}
            <div className="space-y-4 mb-8">
              {question.options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: selectedAnswer === null ? 1.02 : 1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={selectedAnswer !== null}
                  className={`w-full p-5 rounded-xl text-left transition-all ${getOptionStyle(
                    index
                  )}`}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-semibold ${
                        selectedAnswer === null
                          ? 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                          : index === question.correctAnswer
                          ? 'bg-green-500 text-white'
                          : index === selectedAnswer
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="text-gray-900 dark:text-gray-100 font-medium flex-1">
                      {option}
                    </span>
                    {selectedAnswer !== null && index === question.correctAnswer && (
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                    )}
                    {selectedAnswer === index &&
                      index !== question.correctAnswer && (
                        <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                      )}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Explanation */}
            {selectedAnswer !== null && question.explanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-400 rounded-lg"
              >
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-1">
                  💡 Explanation
                </p>
                <p className="text-sm text-blue-800 dark:text-blue-200">{question.explanation}</p>
              </motion.div>
            )}

            {/* Next Button */}
            {selectedAnswer !== null && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleNext}
                className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold text-lg hover:shadow-lg transition-all"
              >
                <span>{isLastQuestion ? 'View Results' : 'Next Question'}</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
};

export default Quiz;
