
import React, { useState, KeyboardEvent } from 'react';
import { SendIcon } from './Icons';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSendMessage(text);
      setText('');
    }
  };
  
  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(new Event('submit') as unknown as React.FormEvent);
    }
  };

  return (
    <div className="p-4 border-t border-slate-700 bg-slate-800">
      <form onSubmit={handleSubmit} className="flex items-center space-x-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Ask about baggage, check-in, or flight changes..."
          className="flex-grow bg-slate-900 text-white placeholder-slate-500 rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
          rows={1}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-800"
        >
          <SendIcon />
        </button>
      </form>
    </div>
  );
};

export default ChatInput;
