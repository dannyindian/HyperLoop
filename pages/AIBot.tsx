
import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, Loader2, RefreshCw, BarChart3, TrendingUp, AlertCircle, Users } from 'lucide-react';
import { useApp } from '../store';
import { analyzeBusinessData } from '../services/geminiService';

const AIBotPage = () => {
  const { products, orders, theme } = useApp();
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: 'Hello! I am your enterprise AI business intelligence engine. I can analyze your sales trends, inventory health, and provide growth recommendations. What would you like to know today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const result = await analyzeBusinessData({ products, orders }, userMsg);
    
    setMessages(prev => [...prev, { role: 'bot', text: result || "I encountered an error processing your data. Please try rephrasing." }]);
    setIsLoading(false);
  };

  const suggestionPills = [
    { label: 'Revenue Trends', prompt: 'Summarize the revenue growth trends across all brands.' },
    { label: 'Low Stock Report', prompt: 'Which products are nearing critical stock levels?' },
    { label: 'Best Seller', prompt: 'What is our current best-selling product and its performance?' }
  ];

  const cardClasses = theme === 'dark' || theme === 'midnight' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100';

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-160px)] flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-100">
            <Bot size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">AI Business Intelligence</h1>
            <p className="text-slate-500 text-sm font-medium">Powered by Gemini Pro for UTII Solutions</p>
          </div>
        </div>
        <button 
          onClick={() => setMessages([messages[0]])}
          className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
          title="Reset Conversation"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      <div className={`flex-1 ${cardClasses} rounded-[40px] border shadow-2xl flex flex-col overflow-hidden`}>
        {/* Chat Feed */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/50 dark:bg-slate-900/50 custom-scrollbar">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
              <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 rounded-2xl shrink-0 flex items-center justify-center border ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 text-white border-indigo-700' 
                    : 'bg-white text-indigo-600 border-slate-200 shadow-sm'
                }`}>
                  {m.role === 'user' ? <Users size={18} /> : <Bot size={18} />}
                </div>
                <div className={`p-5 rounded-[28px] text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 text-white shadow-xl rounded-tr-none' 
                    : 'bg-white dark:bg-slate-800 dark:text-slate-200 text-slate-800 shadow-md border border-slate-100 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center border border-slate-100 shadow-sm">
                  <Bot size={18} className="text-indigo-600" />
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-[28px] rounded-tl-none shadow-md border border-slate-100 flex gap-3 items-center">
                   <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                   </div>
                   <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Processing Data...</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-8 border-t border-slate-100 bg-white dark:bg-slate-800">
          <div className="flex flex-wrap gap-2 mb-6">
            {suggestionPills.map(pill => (
              <button 
                key={pill.label}
                onClick={() => { setInput(pill.prompt); handleSend(); }}
                className="px-4 py-2 bg-slate-100 hover:bg-indigo-50 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 rounded-full text-xs font-black transition-all border border-transparent hover:border-indigo-200"
              >
                {pill.label}
              </button>
            ))}
          </div>
          <div className="flex gap-3 relative group">
            <input 
              type="text" 
              placeholder="Ask about your business performance, revenue, or inventory..."
              className="flex-1 px-8 py-5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-[32px] text-lg font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all dark:text-white"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="px-10 bg-indigo-600 text-white rounded-[28px] font-black hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2 shadow-2xl shadow-indigo-200 active:scale-95"
            >
              Send <Send size={20} />
            </button>
            <Sparkles size={24} className="absolute -top-3 -right-3 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIBotPage;
