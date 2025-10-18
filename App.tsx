import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { ChatWindow } from './components/ChatWindow';
import { InputBar } from './components/InputBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { useTheme } from './hooks/useTheme';
import { ChatMessage, MessageRole, InputBarRef } from './types';
import { startChat, sendMessageStream } from './services/geminiService';
import { Chat } from '@google/genai';

const initialMessage: ChatMessage = {
  role: MessageRole.MODEL,
  content: "Hello! I'm Cs.Ai, your professional AI assistant. How can I help you today?",
};


function App() {
  const [theme, toggleTheme] = useTheme();
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const storedMessages = localStorage.getItem('cs-ai-chat-messages');
      if (storedMessages) {
        const parsedMessages = JSON.parse(storedMessages);
        return parsedMessages.length > 0 ? parsedMessages : [initialMessage];
      }
    } catch (error) {
      console.error("Failed to parse messages from localStorage", error);
    }
    return [initialMessage];
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const inputBarRef = useRef<InputBarRef>(null);

  useEffect(() => {
    chatRef.current = startChat();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cs-ai-chat-messages', JSON.stringify(messages));
    } catch (error) {
      console.error("Failed to save messages to localStorage", error);
    }
  }, [messages]);


  const handleNewChat = () => {
    setMessages([initialMessage]);
    chatRef.current = startChat();
  };

  const handleSendMessage = async (message: string, image?: { mimeType: string; data: string; }) => {
    if (isLoading || !chatRef.current) return;

    setIsLoading(true);

    const userMessage: ChatMessage = {
      role: MessageRole.USER,
      content: message,
      ...(image && { image: `data:${image.mimeType};base64,${image.data}` }),
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);

    try {
      const stream = await sendMessageStream(chatRef.current, message, image);
      
      let modelResponse = '';
      setMessages((prev) => [
        ...prev,
        { role: MessageRole.MODEL, content: '' },
      ]);

      for await (const chunk of stream) {
        const chunkText = chunk.text;
        modelResponse += chunkText;
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage && lastMessage.role === MessageRole.MODEL) {
            newMessages[newMessages.length - 1] = {
              ...lastMessage,
              content: modelResponse,
            };
          }
          return newMessages;
        });
      }

    } catch (error) {
      const errorMessage: ChatMessage = {
        role: MessageRole.ERROR,
        content: error instanceof Error ? error.message : 'An unknown error occurred.',
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSuggestion = (prompt: string) => {
    // For "Upload images", we trigger the file input
    if (prompt === 'Upload images') {
      inputBarRef.current?.triggerImageUpload();
    } else {
      // For text prompts, we set the input value and focus it
      inputBarRef.current?.setInputValue(prompt);
      inputBarRef.current?.focusInput();
    }
  };
  
  const showWelcomeScreen = messages.length <= 1;

  return (
    <div className={`flex flex-col h-screen font-sans bg-gray-100 dark:bg-gray-900 transition-colors duration-300`}>
      <Header onNewChat={handleNewChat} theme={theme} toggleTheme={toggleTheme} />
      <main className={`flex-1 flex flex-col overflow-hidden ${showWelcomeScreen && 'dark:bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] dark:from-gray-700/50 dark:via-gray-900 dark:to-gray-900'}`}>
        {showWelcomeScreen ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <WelcomeScreen onSuggestionClick={handleSuggestion} />
          </div>
        ) : (
          <ChatWindow messages={messages} />
        )}
        <InputBar ref={inputBarRef} onSendMessage={handleSendMessage} isLoading={isLoading} />
      </main>
    </div>
  );
}

export default App;