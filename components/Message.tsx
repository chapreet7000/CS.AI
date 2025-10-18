import React from 'react';
import { ChatMessage, MessageRole } from '../types';
import { UserIcon } from './icons/UserIcon';
import { CsAiIcon } from './icons/CsAiIcon';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MessageProps {
  message: ChatMessage;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === MessageRole.USER;
  const isModel = message.role === MessageRole.MODEL;
  const isError = message.role === MessageRole.ERROR;

  const containerClasses = `flex items-start gap-4 animate-fade-in`;
  const icon = isUser ? <UserIcon className="w-8 h-8 rounded-full text-gray-600 dark:text-gray-400" /> : <CsAiIcon className="w-8 h-8 text-blue-500" />;
  
  // Conditionally add a background for model/error messages for better distinction
  const messageBubbleClasses = isUser ? '' : 'bg-white/50 dark:bg-gray-800/50 rounded-lg p-4';

  return (
    <div className={containerClasses}>
      <div className="flex-shrink-0 mt-1">{icon}</div>
      <div className={`flex-1 overflow-hidden ${messageBubbleClasses}`}>
        <div className={`prose dark:prose-invert max-w-none ${isError ? 'text-red-500 dark:text-red-400' : 'text-gray-800 dark:text-gray-200'}`}>
          {message.image && (
            <div className="mb-2">
              <img src={message.image} alt="User upload" className="max-w-xs rounded-lg border border-gray-200 dark:border-gray-700" />
            </div>
          )}
          {isModel && message.content ? (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          ) : (
            <p className="whitespace-pre-wrap">{message.content}</p>
          )}
          {/* A blinking cursor for the empty, streaming message */}
          {isModel && !message.content && <span className="animate-pulse">▍</span>}
        </div>
      </div>
    </div>
  );
};