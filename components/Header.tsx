import React from 'react';
import { ThemeToggle } from './ThemeToggle';
import { CsAiIcon } from './icons/CsAiIcon';
import { CsAcademyIcon } from './icons/CsAcademyIcon';
import { PlusIcon } from './icons/PlusIcon';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onNewChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, onNewChat }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-900/50 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 transition-colors duration-300 z-10">
      <div className="flex items-center gap-3">
        <CsAiIcon className="w-8 h-8 text-cyan-500" />
        <div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">CS.AI</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">Powered by CS Academy</p>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={onNewChat}
          className="flex items-center gap-2 p-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
          aria-label="New Chat"
        >
          <PlusIcon className="w-5 h-5" />
          <span className="hidden sm:inline">New Chat</span>
        </button>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        <a 
          href="https://cs.academy"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-200"
          aria-label="CS Academy"
        >
          <CsAcademyIcon className="w-5 h-5" />
          <span className="hidden sm:inline">CS Academy</span>
        </a>
      </div>
    </header>
  );
};