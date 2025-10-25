
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, Role } from '../types';
import { getGroundedResponse } from '../services/geminiService';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import KnowledgeBase from './KnowledgeBase';

const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! How can I help you with your travel plans today?",
      role: 'bot',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = useCallback(async (inputText: string) => {
    if (!inputText.trim()) return;

    const newUserMessage: Message = {
      id: Date.now(),
      text: inputText,
      role: 'user',
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const botResponseText = await getGroundedResponse(inputText);
      const newBotMessage: Message = {
        id: Date.now() + 1,
        text: botResponseText,
        role: 'bot',
      };
      setMessages((prev) => [...prev, newBotMessage]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Sorry, I couldn't get a response. ${errorMessage}`);
      const errorBotMessage: Message = {
        id: Date.now() + 1,
        text: `Sorry, I'm having trouble connecting. Please try again later.`,
        role: 'bot',
      };
      setMessages((prev) => [...prev, errorBotMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="flex h-full">
      <div className="flex-grow flex flex-col h-full">
        <div className="flex-grow p-6 overflow-y-auto">
          <div className="flex flex-col space-y-4">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && <MessageBubble message={{ id: 0, role: 'bot', text: '...' }} isLoading={true} />}
            <div ref={messagesEndRef} />
          </div>
        </div>
        {error && <div className="text-red-400 px-6 pb-2 text-sm">{error}</div>}
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
      <KnowledgeBase />
    </div>
  );
};

export default ChatWindow;
