
import React, { useState } from 'react';
import { getHairAdvice } from '../services/geminiService';

export const AIConsultant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    const result = await getHairAdvice(question);
    setAnswer(result);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-brand-green text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
      ) : (
        <div className="w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-zinc-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-brand-green text-white p-4 flex justify-between items-center">
            <span className="font-semibold text-sm tracking-wide">Consultoria Express</span>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 max-h-96 overflow-y-auto bg-brand-bg">
            {answer ? (
              <div className="space-y-4">
                <div className="bg-white/80 p-3 rounded-xl border border-zinc-100">
                  <p className="text-xs font-bold text-brand-light mb-1 uppercase tracking-tighter">Sua Dúvida:</p>
                  <p className="text-sm text-brand-dark">{question}</p>
                </div>
                <div className="bg-white p-3 rounded-xl border border-brand-light/20 shadow-sm">
                  <p className="text-xs font-bold text-brand-light/60 mb-1 uppercase tracking-tighter">Especialista Virtual:</p>
                  <div className="text-sm text-brand-dark leading-relaxed whitespace-pre-wrap font-light">{answer}</div>
                </div>
                <button 
                  onClick={() => { setAnswer(''); setQuestion(''); }}
                  className="text-xs text-brand-green font-bold hover:underline"
                >
                  Fazer outra pergunta
                </button>
              </div>
            ) : (
              <p className="text-sm text-brand-light text-center py-4 font-light">
                Olá! Pergunte algo sobre Mega Hair e eu te respondo agora.
              </p>
            )}
          </div>

          {!answer && (
            <form onSubmit={handleSubmit} className="p-4 border-t border-zinc-100 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ex: Mega Hair dói?"
                  className="flex-grow text-sm border border-zinc-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-green/50"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !question.trim()}
                  className="bg-brand-green text-white rounded-lg px-3 py-2 hover:opacity-90 transition-colors disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                    </svg>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
