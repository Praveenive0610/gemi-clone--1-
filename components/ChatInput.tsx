
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { SendIcon } from './Icons';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const [isInitialState, setIsInitialState] = useState(true);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const autoResizeTextarea = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      const scrollHeight = textarea.scrollHeight;
      textarea.style.height = `${scrollHeight}px`;
    }
  }, []);

  useEffect(() => {
    autoResizeTextarea();
  }, [input, autoResizeTextarea]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e as any);
    }
  };

  useEffect(() => {
    if (input) {
      setIsInitialState(false);
    }
  }, [input]);

  if (isInitialState) {
    return (
      <div className="w-full h-[calc(100vh-200px)] flex flex-col items-center justify-center max-w-2xl mx-auto px-4">
        <form 
          onSubmit={handleSubmit}
          className="w-full relative shadow-lg rounded-2xl bg-white p-4"
        >
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter your prompt here..."
            className="w-full bg-transparent text-red-600 placeholder-red-400 focus:outline-none resize-none pr-12 min-h-[100px] text-lg"
            disabled={isLoading}
            autoFocus
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-4 bottom-4 p-2 rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed enabled:bg-red-600 enabled:hover:bg-red-700"
            aria-label="Send message"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <SendIcon className="w-5 h-5 text-red-600" />
            )}
          </button>
        </form>
      </div>
    );
  }

  return (
  <div className="w-full max-w-4xl mx-auto px-4">
    <form 
      onSubmit={handleSubmit}
      className="relative flex items-end p-3 bg-white rounded-2xl shadow-lg"
    >
    <textarea
      ref={textareaRef}
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder="Enter a prompt here"
      className="w-full bg-transparent text-red-600 placeholder-red-400 focus:outline-none resize-none pr-12 max-h-52"
      rows={1}
      disabled={isLoading}
      autoFocus
    />
    <button
      type="submit"
      disabled={!input.trim() || isLoading}
      className="absolute right-3 bottom-3 p-2 rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed enabled:bg-red-600 enabled:hover:bg-red-700"
      aria-label="Send message"
    >
      {isLoading ? (
        <div className="w-5 h-5 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
      ) : (
        <SendIcon className="w-5 h-5 text-red-600" />
      )}
    </button>
    </form>
  </div>
  );
};
