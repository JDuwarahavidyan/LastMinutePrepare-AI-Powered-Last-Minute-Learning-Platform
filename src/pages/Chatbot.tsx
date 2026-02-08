import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { mockChatMessages } from '../data/mockData';
import { ChatMessage } from '../types';
import { Send, Bot, User, Sparkles } from 'lucide-react';

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<number | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Cleanup timeout on unmount
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  const handleSend = () => {
    const trimmedInput = inputValue.trim();
    if (trimmedInput === '') return;

    // Limit message length to prevent abuse
    if (trimmedInput.length > 1000) {
      alert('Message is too long. Please keep it under 1000 characters.');
      return;
    }

    // Add user message
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: trimmedInput,
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Clear any existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Simulate AI response
    typingTimeoutRef.current = setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: getAIResponse(trimmedInput),
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
      typingTimeoutRef.current = null;
    }, 1500);
  };

  const getAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('machine learning') || input.includes('ml')) {
      return 'Machine Learning is a fascinating field! It\'s a subset of AI that enables systems to learn and improve from experience. The key is that the system learns patterns from data without being explicitly programmed. Would you like to know about specific types like supervised or unsupervised learning?';
    } else if (input.includes('supervised learning')) {
      return 'Supervised learning is where we train a model using labeled data. Think of it as learning with a teacher - the algorithm learns from example input-output pairs. Common algorithms include Linear Regression, Decision Trees, and Neural Networks. What specific aspect would you like to explore?';
    } else if (input.includes('neural network')) {
      return 'Neural Networks are computing systems inspired by the human brain! They consist of layers of interconnected nodes (neurons) that process information. Each connection has a weight that gets adjusted during training. They\'re particularly powerful for complex tasks like image recognition and natural language processing.';
    } else if (input.includes('quiz') || input.includes('test')) {
      return 'Great idea! Taking quizzes is an excellent way to reinforce your learning. I can help you prepare by explaining concepts or you can head over to the Quiz section to test your knowledge. What topic would you like to focus on?';
    } else if (input.includes('summary') || input.includes('summarize')) {
      return 'I can help you understand the summaries! Each summary in your library is AI-generated to capture the key concepts from your PDFs. Check out the Summaries section for chapter-wise breakdowns. Is there a specific chapter you\'d like me to explain further?';
    } else if (input.includes('help') || input.includes('how')) {
      return 'I\'m here to help you learn! You can ask me questions about the content in your uploaded PDFs, request explanations of complex topics, or get clarification on any concept. I can also help you prepare for exams by discussing key points. What would you like to learn about?';
    } else {
      return `I understand you're asking about "${userInput}". Based on your study materials, I can help explain this concept in detail. Machine learning topics often involve understanding algorithms, data processing, and model evaluation. Would you like me to break down this specific topic into simpler terms?`;
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedQuestions = [
    'What is Machine Learning?',
    'Explain supervised learning',
    'How do neural networks work?',
    'Generate a quiz for me',
  ];

  return (
    <DashboardLayout title="AI Chatbot">
      <div className="max-w-5xl mx-auto h-[calc(100vh-10rem)] md:h-[calc(100vh-12rem)] flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-500 to-teal-500 rounded-xl md:rounded-2xl p-4 md:p-6 text-white mb-4 md:mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="w-10 h-10 md:w-14 md:h-14 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 md:w-8 md:h-8 text-white" />
              </div>
              <div>
                <h2 className="text-lg md:text-2xl font-bold mb-0.5 md:mb-1">💬 AI Learning Assistant</h2>
                <p className="text-xs md:text-base text-green-100">Ask me anything about your study materials</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Chat Container */}
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl md:rounded-2xl shadow-xl overflow-hidden flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 md:p-6 space-y-3 md:space-y-4">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`flex items-start space-x-2 md:space-x-3 max-w-[85%] sm:max-w-3xl ${
                      message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    {/* Avatar */}
                    <div
                      className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.role === 'user'
                          ? 'bg-gradient-to-br from-primary-500 to-secondary-500'
                          : 'bg-gradient-to-br from-green-500 to-teal-500'
                      }`}
                    >
                      {message.role === 'user' ? (
                        <User className="w-4 h-4 md:w-5 md:h-5 text-white" />
                      ) : (
                        <Bot className="w-4 h-4 md:w-5 md:h-5 text-white" />
                      )}
                    </div>

                    {/* Message Bubble */}
                    <div
                      className={`rounded-xl md:rounded-2xl px-3 py-2.5 md:px-6 md:py-4 ${
                        message.role === 'user'
                          ? 'bg-gradient-to-br from-primary-500 to-secondary-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                      }`}
                    >
                      <p className="text-xs md:text-sm leading-relaxed">{message.content}</p>
                      <p
                        className={`text-[10px] md:text-xs mt-1 md:mt-2 ${
                          message.role === 'user' ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-start space-x-2 md:space-x-3 max-w-3xl">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-xl md:rounded-2xl px-4 py-3 md:px-6 md:py-4">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"
                        style={{ animationDelay: '0.2s' }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"
                        style={{ animationDelay: '0.4s' }}
                      ></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions (shown when chat is empty) */}
          {messages.length === 1 && (
            <div className="px-3 md:px-6 pb-3 md:pb-4">
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mb-2 md:mb-3 flex items-center space-x-2">
                <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
                <span>Try asking:</span>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInputValue(question)}
                    className="text-left px-4 py-2 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-200 transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-3 md:p-4">
            <div className="flex items-end space-x-2 md:space-x-3">
              <div className="flex-1 relative">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything..."
                  rows={1}
                  maxLength={1000}
                  className="w-full px-3 py-2.5 md:px-4 md:py-3 border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg md:rounded-xl focus:outline-none focus:border-primary-500 dark:focus:border-primary-400 resize-none text-sm md:text-base text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                  style={{ minHeight: '44px', maxHeight: '120px' }}
                  aria-label="Chat message input"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSend}
                disabled={inputValue.trim() === '' || isTyping}
                className={`px-4 py-2.5 md:px-6 md:py-3 rounded-lg md:rounded-xl font-medium transition-all flex items-center justify-center space-x-2 ${
                  inputValue.trim() === '' || isTyping
                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-green-500 to-teal-500 text-white hover:shadow-lg'
                }`}
              >
                <Send className="w-4 h-4 md:w-5 md:h-5" />
                <span className="hidden md:inline">Send</span>
              </motion.button>
            </div>
            <p className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 mt-1.5 md:mt-2">
              Press Enter to send, Shift + Enter for new line
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Chatbot;
