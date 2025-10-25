
import React from 'react';
import { Message } from '../types';
import { UserIcon, BotIcon } from './Icons';

interface MessageBubbleProps {
  message: Message;
  isLoading?: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isLoading = false }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-10 h-10 rounded-full bg-slate-700 flex-shrink-0 flex items-center justify-center">
          <BotIcon />
        </div>
      )}
      <div
        className={`max-w-xl px-5 py-3 rounded-2xl ${
          isUser
            ? 'bg-blue-600 rounded-br-none'
            : 'bg-slate-700 rounded-bl-none'
        }`}
      >
        {isLoading ? (
          <div className="flex items-center justify-center space-x-1">
            <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
            <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
            <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></span>
          </div>
        ) : (
          <p className="text-white whitespace-pre-wrap">{message.text}</p>
        )}
      </div>
       {isUser && (
        <div className="w-10 h-10 rounded-full bg-slate-600 flex-shrink-0 flex items-center justify-center">
          <UserIcon />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
