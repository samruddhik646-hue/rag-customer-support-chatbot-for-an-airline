
import React from 'react';
import ChatWindow from './components/ChatWindow';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 min-h-screen flex flex-col items-center justify-center font-sans text-white p-4">
      <div className="w-full max-w-4xl h-[90vh] flex flex-col">
        <header className="mb-6 text-center">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
            Airline Customer Support
          </h1>
          <p className="text-slate-400 mt-2">
            Your AI-powered assistant for all travel queries.
          </p>
        </header>
        <main className="flex-grow flex flex-col bg-slate-800 rounded-2xl shadow-2xl overflow-hidden border border-slate-700">
          <ChatWindow />
        </main>
      </div>
    </div>
  );
};

export default App;
