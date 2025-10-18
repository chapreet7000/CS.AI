import React from 'react';
import { CsAiIcon } from './icons/CsAiIcon';

interface WelcomeScreenProps {
  onSuggestionClick: (prompt: string) => void;
}

const suggestions = [
  { text: 'Ask anything', emoji: '💬', prompt: '' },
  { text: 'Upload images', emoji: '🖼️', prompt: 'Upload images' },
  { text: 'Get code help', emoji: '💻', prompt: 'Help me debug this code: ' },
  { text: 'Creative writing', emoji: '✨', prompt: 'Write a short story about ' },
];

const SuggestionButton: React.FC<{ text: string; emoji: string; onClick: () => void; }> = ({ text, emoji, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center justify-center gap-2 w-full sm:w-auto text-left p-3 bg-gray-500/10 dark:bg-gray-800/60 rounded-lg border border-gray-500/20 dark:border-gray-700/80 hover:bg-gray-500/20 dark:hover:bg-gray-700/80 transition-all duration-200"
  >
    <span className="text-xl">{emoji}</span>
    <span className="font-medium text-gray-800 dark:text-gray-200">{text}</span>
  </button>
);

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSuggestionClick }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-4 animate-fade-in">
      <div className="mb-6 w-24 h-24 rounded-3xl flex items-center justify-center bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg">
        <CsAiIcon className="w-14 h-14 text-white" strokeWidth="1.5" />
      </div>

      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 dark:text-white mb-3">
        Welcome to CS.AI
      </h1>
      <p className="max-w-xl text-gray-600 dark:text-gray-300 mb-8 text-lg">
        Your intelligent assistant powered by CS Academy. Ask questions, analyze images, write code, and explore limitless possibilities!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
        {suggestions.map((s) => (
          <SuggestionButton 
            key={s.text}
            text={s.text} 
            emoji={s.emoji} 
            onClick={() => onSuggestionClick(s.prompt)}
          />
        ))}
      </div>
    </div>
  );
};