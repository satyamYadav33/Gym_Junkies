import React, { useState } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { generateWorkoutTip, generatePersonalizedPlan } from '../services/geminiService';

const AiTrainerModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'tip' | 'plan'>('tip');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse(null);

    let result = '';
    if (mode === 'tip') {
        result = await generateWorkoutTip(input);
    } else {
        result = await generatePersonalizedPlan(input);
    }

    setResponse(result);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-lime-400 hover:bg-lime-300 text-black p-4 rounded-full shadow-[0_0_20px_rgba(163,230,53,0.5)] transition-all animate-bounce hover:animate-none"
      >
        <Bot size={28} />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-dark-800 w-full max-w-md rounded-2xl border border-lime-400/30 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-dark-900 p-4 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bot className="text-lime-400" />
                <h3 className="text-white font-bold">AI Coach</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 flex-grow overflow-y-auto">
                {!response && !loading && (
                    <div className="text-center space-y-4">
                        <Sparkles className="w-12 h-12 text-lime-400 mx-auto opacity-50" />
                        <p className="text-gray-300">
                            I'm your personal AI fitness assistant. What can I help you with today?
                        </p>
                        <div className="flex gap-2 justify-center mt-4">
                            <button 
                                onClick={() => setMode('tip')} 
                                className={`px-4 py-2 rounded-full text-sm font-bold border transition-colors ${mode === 'tip' ? 'bg-lime-400 text-black border-lime-400' : 'text-gray-400 border-gray-600'}`}
                            >
                                Quick Tip
                            </button>
                            <button 
                                onClick={() => setMode('plan')} 
                                className={`px-4 py-2 rounded-full text-sm font-bold border transition-colors ${mode === 'plan' ? 'bg-lime-400 text-black border-lime-400' : 'text-gray-400 border-gray-600'}`}
                            >
                                Mini Plan
                            </button>
                        </div>
                    </div>
                )}

                {loading && (
                    <div className="flex justify-center items-center py-10">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-lime-400"></div>
                    </div>
                )}

                {response && (
                    <div className="bg-dark-900 rounded-xl p-4 border border-white/5">
                        <p className="text-white text-lg font-medium leading-relaxed" dangerouslySetInnerHTML={{ __html: response }}></p>
                        <button onClick={() => { setResponse(null); setInput(''); }} className="mt-4 text-xs text-lime-400 hover:underline">Ask something else</button>
                    </div>
                )}
            </div>

            {/* Footer / Input */}
            <form onSubmit={handleSubmit} className="p-4 bg-dark-900 border-t border-white/10 flex gap-2">
                <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={mode === 'tip' ? "E.g., I want to run faster..." : "E.g., I'm a beginner with 30 mins a day..."}
                    className="flex-grow bg-dark-800 text-white rounded-lg px-4 py-3 outline-none focus:ring-1 focus:ring-lime-400 placeholder-gray-600"
                />
                <button type="submit" disabled={loading} className="bg-lime-400 text-black p-3 rounded-lg hover:bg-lime-300 transition-colors disabled:opacity-50">
                    <Send size={20} />
                </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AiTrainerModal;