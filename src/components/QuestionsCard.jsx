import { useState } from 'react';

export default function QuestionsCard({ questions }) {
  const [copied, setCopied] = useState(false);
  const [editableQuestions, setEditableQuestions] = useState(questions.join('\n'));

  const handleCopy = () => {
    navigator.clipboard.writeText(editableQuestions);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-green-400">Client Questions</h3>
        <button 
          onClick={handleCopy}
          className="text-sm bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded text-white border border-gray-600"
        >
          {copied ? '✅ Copied!' : '📋 Copy'}
        </button>
      </div>
      <textarea
        className="w-full bg-gray-950 text-gray-300 p-3 rounded border border-gray-700 focus:ring-1 focus:ring-green-500 outline-none resize-none h-32"
        value={editableQuestions}
        onChange={(e) => setEditableQuestions(e.target.value)}
      />
    </div>
  );
}