import React, { useState } from 'react';
import {
  Search,
  Bell,
  Mic,
  Send,
  Paperclip,
  Map,
  Zap,
  FileText,
  MessageCircle
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { useEffect } from "react";
import { twMerge } from 'tailwind-merge';
import { chatWithGemini } from '../services/gemini';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const AIHelper = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: "I've analyzed your profile, Yashika. Your Cloud Computing skills could use a boost. Based on current market trends, adding AWS or Azure certifications would put you in the top 5% of applicants for the roles you're targeting." }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);

    setIsThinking(true);
    try {
      const response = await chatWithGemini(userMsg, messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })), true);
      setMessages(prev => [...prev, { role: 'model', text: response || 'Sorry, I encountered an error.' }]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-88px)] bg-gray-50/50">
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img src="https://picsum.photos/seed/mentor/100/100" alt="Mentor" referrerPolicy="no-referrer" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Ready to level up, Yashika?</h4>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-600"><Search className="w-5 h-5" /></button>
            <button className="p-2 text-gray-400 hover:text-gray-600"><Bell className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {messages.map((m, i) => (
            <div key={i} className={cn("flex gap-4", m.role === 'user' ? "flex-row-reverse" : "flex-row")}>
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0",
                m.role === 'user' ? "bg-orange-400" : "bg-indigo-600"
              )}>
                {m.role === 'user' ? 'YA' : 'AH'}
              </div>
              <div className={cn(
                "p-6 rounded-3xl max-w-[80%] shadow-sm",
                m.role === 'user' ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white text-gray-700 rounded-tl-none border border-gray-100"
              )}>
                <p className="text-sm leading-relaxed">{m.text}</p>
                {m.role === 'model' && i === 0 && (
                  <div className="mt-6 flex gap-3">
                    <button className="px-4 py-2 bg-gray-50 text-gray-700 text-xs font-bold rounded-xl border border-gray-100 flex items-center gap-2 hover:bg-gray-100 transition-all">
                      <Map className="w-4 h-4" /> Update Roadmap
                    </button>
                    <button className="px-4 py-2 bg-gray-50 text-gray-700 text-xs font-bold rounded-xl border border-gray-100 flex items-center gap-2 hover:bg-gray-100 transition-all">
                      <Zap className="w-4 h-4" /> Show Cloud Resources
                    </button>
                  </div>
                )}
                <div className={cn("mt-2 text-[10px] uppercase tracking-widest opacity-50", m.role === 'user' ? "text-right" : "text-left")}>
                  {m.role === 'user' ? 'Delivered • 10:24 AM' : 'Career AI'}
                </div>
              </div>
            </div>
          ))}
          {isThinking && (
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white shrink-0">AH</div>
              <div className="p-4 bg-white rounded-3xl rounded-tl-none border border-gray-100 shadow-sm flex gap-1">
                <span className="w-2 h-2 bg-indigo-200 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-75"></span>
                <span className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce delay-150"></span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-8 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { label: 'Fix Resume', icon: FileText },
              { label: 'Update Roadmap', icon: Map },
              { label: 'Mock Interview', icon: MessageCircle }
            ].map(btn => (
              <button key={btn.label} className="px-6 py-3 bg-gray-50 text-gray-700 text-xs font-bold rounded-2xl border border-gray-100 flex items-center gap-2 hover:bg-gray-100 transition-all whitespace-nowrap">
                <btn.icon className="w-4 h-4 text-gray-400" /> {btn.label}
              </button>
            ))}
          </div>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-gray-600"><Paperclip className="w-5 h-5" /></button>
            </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything to your career mentor, Yashika"
              className="w-full pl-14 pr-24 py-5 bg-gray-50 border-none rounded-3xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={cn("p-2 rounded-full transition-all", isRecording ? "bg-red-50 text-red-500 animate-pulse" : "text-gray-400 hover:text-gray-600")}
              >
                <Mic className="w-5 h-5" />
              </button>
              <button
                onClick={handleSend}
                className="p-3 bg-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIHelper;
