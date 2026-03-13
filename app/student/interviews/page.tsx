import React from 'react';
import { BrainCircuit } from 'lucide-react';

export default function InterviewsPage() {
  return (
    <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] space-y-6">
      <div className="p-4 bg-yellow-500/10 rounded-full text-yellow-600">
        <BrainCircuit size={48} />
      </div>
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          AI Interview Module
        </h1>
        <p className="text-slate-500 mt-2">
          Your intelligent mock interview session is being prepared...
        </p>
      </div>
      <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-lg font-semibold transition-all">
        Start Practice Session
      </button>
    </div>
  );
}