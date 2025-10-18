import React, { useState, KeyboardEvent, useRef, ChangeEvent, forwardRef, useImperativeHandle } from 'react';
import { SendIcon } from './icons/SendIcon';
import { PaperclipIcon } from './icons/PaperclipIcon';
import { XIcon } from './icons/XIcon';
import { InputBarRef } from '../types';

interface InputBarProps {
  onSendMessage: (message: string, image?: { mimeType: string; data: string; }) => void;
  isLoading: boolean;
}

const fileToBase64 = (file: File): Promise<{ mimeType: string; data: string }> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const parts = result.split(',');
      if (parts.length !== 2) {
        return reject(new Error('Invalid data URL format'));
      }
      const mimeType = parts[0].split(':')[1].split(';')[0];
      const data = parts[1];
      resolve({ mimeType, data });
    };
    reader.onerror = (error) => reject(error);
  });

export const InputBar = forwardRef<InputBarRef, InputBarProps>(({ onSendMessage, isLoading }, ref) => {
  const [input, setInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageData, setImageData] = useState<{ mimeType: string; data: string; } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useImperativeHandle(ref, () => ({
    triggerImageUpload: () => {
      fileInputRef.current?.click();
    },
    setInputValue: (value: string) => {
      setInput(value);
    },
    focusInput: () => {
      textareaRef.current?.focus();
    }
  }));

  const handleSend = () => {
    if ((input.trim() || imageData) && !isLoading) {
      onSendMessage(input, imageData ?? undefined);
      setInput('');
      setImageData(null);
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        return;
      }
      setImagePreview(URL.createObjectURL(file));
      const { mimeType, data } = await fileToBase64(file);
      setImageData({ mimeType, data });
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageData(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <div className="p-4 bg-light-surface/80 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-800 backdrop-blur-sm transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        {imagePreview && (
          <div className="relative inline-block mb-2">
            <img src={imagePreview} alt="Selected preview" className="h-24 w-auto rounded-lg" />
            <button 
              onClick={handleRemoveImage}
              className="absolute -top-2 -right-2 bg-gray-700/50 text-white rounded-full p-1 hover:bg-gray-800/70"
              aria-label="Remove image"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        )}
        <div className="flex items-start gap-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="p-3 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 transition-colors"
            aria-label="Attach image"
          >
            <PaperclipIcon className="w-6 h-6" />
          </button>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask CS.AI anything... (Shift+Enter for new line)"
            rows={1}
            style={{maxHeight: '200px'}}
            className="flex-1 p-3 bg-gray-200 dark:bg-gray-800 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent transition-all duration-200"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || (!input.trim() && !imageData)}
            className="p-3 flex items-center justify-center rounded-full bg-light-accent dark:bg-dark-accent text-white disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-light-accent dark:focus:ring-dark-accent"
            aria-label="Send message"
          >
            <SendIcon className="w-6 h-6" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            className="hidden"
            accept="image/*"
          />
        </div>
      </div>
    </div>
  );
});