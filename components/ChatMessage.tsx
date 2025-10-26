
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Message } from '../types';
import { UserIcon, GeminiIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const { role, content } = message;
  const isUserModel = role === 'model';

  return (
    <div className={`py-6 ${isUserModel ? 'bg-red-100' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-4 flex items-start space-x-4">
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-red-600">
            {isUserModel ? <GeminiIcon className="w-6 h-6 text-white" /> : <UserIcon className="w-6 h-6 text-red-600"/>}
        </div>
        <div className="flex-grow overflow-x-auto">
            <div className="prose prose-p:my-2 prose-headings:my-4 prose-blockquote:my-2 prose-pre:bg-red-50 prose-pre:p-4 prose-pre:rounded-lg text-red-700">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {content}
                </ReactMarkdown>
            </div>
        </div>
      </div>
    </div>
  );
};
