import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Brain,
  Layers,
  MessageSquare,
  X,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/summaries', icon: FileText, label: 'Summaries' },
    { path: '/quiz', icon: Brain, label: 'Quizzes' },
    { path: '/flashcards', icon: Layers, label: 'Flashcards' },
    { path: '/chatbot', icon: MessageSquare, label: 'AI Chatbot' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar - Desktop: always visible, Mobile: slide in when open */}
      <aside
        className={`fixed lg:relative left-0 top-0 h-full w-72 sm:w-80 bg-white dark:bg-gray-900 shadow-xl z-50 
          transform transition-all duration-300 ease-in-out lg:transform-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo - matching header padding */}
          <div className="px-3 sm:px-4 md:px-6 py-3 md:py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2 min-w-0">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Brain className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <span className="font-bold text-base md:text-xl text-gray-900 dark:text-white truncate">
                LastMinutePrepare
              </span>
            </Link>
            <button
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-3 md:p-4 space-y-1 md:space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => onClose()}
                  className={`flex items-center space-x-3 px-3 md:px-4 py-2.5 md:py-3 rounded-lg transition-all ${
                    active
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg shadow-primary-500/30'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium text-sm md:text-base">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-3 md:p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-800 rounded-lg p-3 md:p-4 border-2 border-transparent dark:border-gray-700">
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                💡 Pro Tip
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Upload multiple PDFs to generate comprehensive study materials
                instantly!
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
