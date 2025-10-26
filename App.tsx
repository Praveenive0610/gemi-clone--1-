
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { Message } from './types';
import { ChatInput } from './components/ChatInput';
import { ChatMessage } from './components/ChatMessage';
import { Sidebar } from './components/Sidebar';
import { GeminiIcon, MenuIcon } from './components/Icons';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [chat, setChat] = useState<Chat | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initChat = () => {
    try {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set.");
        }
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const newChat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: 'You are Sparks AI, a helpful and friendly AI assistant created by Sparks Tech. Your responses should be formatted in Markdown.',
            },
        });
        setChat(newChat);
        return newChat;
    } catch (e) {
        console.error(e);
        setError("Failed to initialize the AI model. Please check the API key and configuration.");
        return null;
    }
  };

  const handleSendMessage = async (userMessage: string) => {
    setError(null);
    setIsLoading(true);
    const updatedMessages: Message[] = [
      ...messages,
      { role: 'user', content: userMessage },
      { role: 'model', content: '' }, // Placeholder for model response
    ];
    setMessages(updatedMessages);

    let currentChat = chat;
    if (!currentChat) {
        currentChat = initChat();
        if (!currentChat) {
            setIsLoading(false);
            return;
        }
    }

    try {
      const result = await currentChat.sendMessageStream({ message: userMessage });
      let streamedText = '';
      for await (const chunk of result) {
        streamedText += chunk.text;
        setMessages(prev =>
          prev.map((msg, index) =>
            index === prev.length - 1 ? { ...msg, content: streamedText } : msg
          )
        );
      }
    } catch (e) {
      console.error(e);
      const errorMessage = 'An error occurred while fetching the response. Please try again.';
      setError(errorMessage);
       setMessages(prev =>
          prev.map((msg, index) =>
            index === prev.length - 1 ? { ...msg, content: `*${errorMessage}*` } : msg
          )
        );
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleNewChat = () => {
    setMessages([]);
    setChat(null);
    setError(null);
  };
  
  const WelcomeScreen = () => (
  <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <GeminiIcon className="w-16 h-16 mb-4" />
      <h1 className="text-4xl font-bold text-white">Welcome to Sparks Tech AI</h1>
      <p className="text-xl text-white mt-2">Your intelligent AI assistant</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8 max-w-4xl w-full">
        <div className="bg-white p-6 rounded-lg text-red-600">
          <h3 className="text-lg font-semibold mb-2">💡 Examples</h3>
          <ul className="space-y-2 text-sm text-red-400">
            <li>"Explain quantum computing"</li>
            <li>"Write a poem about nature"</li>
            <li>"Help debug my code"</li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-lg text-red-600">
          <h3 className="text-lg font-semibold mb-2">⚡ Capabilities</h3>
          <ul className="space-y-2 text-sm text-red-400">
            <li>Advanced language processing</li>
            <li>Code assistance & debugging</li>
            <li>Creative writing & analysis</li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-lg text-red-600">
          <h3 className="text-lg font-semibold mb-2">⚠️ Limitations</h3>
          <ul className="space-y-2 text-sm text-red-400">
            <li>May occasionally provide incorrect info</li>
            <li>Limited knowledge cutoff</li>
            <li>Cannot access external data</li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
  <div className="flex h-screen w-screen bg-red-600 overflow-hidden">
        <Sidebar onNewChat={handleNewChat} isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        <div className="flex-1 flex flex-col relative">
            <header className="absolute top-0 left-0 p-2 md:hidden z-10">
                <button onClick={() => setIsSidebarOpen(true)} className="p-2 rounded-full hover:bg-gem-gray-700">
                    <MenuIcon className="w-6 h-6" />
                </button>
            </header>

            <main className="flex-1 flex flex-col overflow-y-auto">
                <div className="flex-1">
                    {messages.length === 0 && !isLoading ? (
                        <WelcomeScreen />
                    ) : (
                        <div>
                            {messages.map((msg, index) => (
                                <ChatMessage key={index} message={msg} />
                            ))}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>
                
                <div className="w-full pb-8 pt-4 bg-gradient-to-t from-red-600 to-transparent">
                    {error && <p className="text-red-400 text-center mb-2">{error}</p>}
                    <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
          <p className="text-center text-xs text-white mt-3 px-4">
            Sparks Tech AI • Built with ❤️ by Sparks Tech • © 2025 All rights reserved
          </p>
                </div>
            </main>
        </div>
    </div>
  );
};

export default App;
