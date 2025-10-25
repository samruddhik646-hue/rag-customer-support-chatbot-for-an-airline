
import React, { useState } from 'react';
import { KNOWLEDGE_BASE } from '../constants';
import { Document } from '../types';
import { BookIcon } from './Icons';


const KnowledgeBase: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`transition-all duration-300 ease-in-out bg-slate-800 border-l border-slate-700 h-full flex flex-col ${isOpen ? 'w-80' : 'w-16'}`}>
       <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 bg-slate-900/50 hover:bg-slate-700/50 w-full flex items-center justify-center text-slate-300 transition-colors"
        title={isOpen ? 'Collapse Knowledge Base' : 'Expand Knowledge Base'}
       >
        <BookIcon />
        {isOpen && <span className="font-semibold">Knowledge Base</span>}
       </button>
      <div className="flex-grow overflow-y-auto p-4">
        {isOpen && (
           <ul className="space-y-3">
           {KNOWLEDGE_BASE.map((doc: Document) => (
             <li key={doc.id} className="p-3 bg-slate-700/50 rounded-lg">
               <h4 className="font-bold text-teal-300">{doc.title}</h4>
               <p className="text-xs text-slate-400 mt-1 line-clamp-3">{doc.content.trim()}</p>
             </li>
           ))}
         </ul>
        )}
      </div>
    </div>
  );
};

export default KnowledgeBase;
