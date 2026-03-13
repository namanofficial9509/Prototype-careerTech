import React, { useState, useRef } from 'react';
import {
  Users,
  MessageCircle,
  Share2,
  ThumbsUp,
  Plus,
  ArrowRight,
  Download,
  Search,
  Zap,
  MoreHorizontal,
  FileText,
  Sparkles,
  CheckCircle2,
  Star,
  MessageSquare,
  TrendingUp,
  Image,
  Paperclip,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Community = () => {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [insightText, setInsightText] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setAttachments(prev => [...prev, ...newFiles]);
      // Reset input value so the same file can be selected again if removed
      e.target.value = '';
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const triggerInput = (ref: React.RefObject<HTMLInputElement>) => {
    ref.current?.click();
  };

  return (
    <div className="p-8 pb-16 space-y-8 max-w-[1400px] mx-auto bg-gray-50/30 min-h-screen relative">
      <AnimatePresence>
        {isShareModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsShareModalOpen(false)}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-[32px] shadow-2xl border border-gray-100 overflow-hidden"
            >
              <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-[#3B28CC]" />
                  </div>
                  <h3 className="font-bold text-gray-900">Share Insight</h3>
                </div>
                <button 
                  onClick={() => setIsShareModalOpen(false)}
                  className="p-2 hover:bg-gray-50 rounded-full text-gray-400 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <textarea
                  placeholder="What's on your mind? Share a tip, resource, or success story..."
                  className="w-full min-h-[160px] text-[15px] text-gray-700 placeholder:text-gray-400 border-none focus:ring-0 resize-none font-medium leading-relaxed"
                  value={insightText}
                  onChange={(e) => setInsightText(e.target.value)}
                  autoFocus
                />

                {/* Hidden Inputs */}
                <input type="file" ref={imageInputRef} onChange={handleFileChange} accept="image/*" multiple className="hidden" />
                <input type="file" ref={docInputRef} onChange={handleFileChange} accept=".pdf,.doc,.docx,.txt" multiple className="hidden" />
                <input type="file" ref={fileInputRef} onChange={handleFileChange} multiple className="hidden" />

                {/* Attachments Display */}
                <AnimatePresence>
                  {attachments.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-wrap gap-2 overflow-hidden"
                    >
                      {attachments.map((file, idx) => (
                        <div key={`${file.name}-${idx}`} className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-xl group transition-all hover:border-indigo-100">
                          <FileText className="w-3.5 h-3.5 text-gray-400 group-hover:text-indigo-400" />
                          <span className="text-[11px] font-medium text-gray-600 truncate max-w-[120px]">{file.name}</span>
                          <button 
                            onClick={() => removeAttachment(idx)}
                            className="p-1 hover:bg-rose-50 rounded-full text-gray-400 hover:text-rose-500 transition-all"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-1">
                    {[
                      { icon: Image, label: 'Image', color: 'text-indigo-500 bg-indigo-50', ref: imageInputRef },
                      { icon: FileText, label: 'Document', color: 'text-amber-500 bg-amber-50', ref: docInputRef },
                      { icon: Paperclip, label: 'File', color: 'text-emerald-500 bg-emerald-50', ref: fileInputRef }
                    ].map((btn) => (
                      <button 
                        key={btn.label}
                        onClick={() => triggerInput(btn.ref)}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2 rounded-xl text-[11px] font-bold transition-all hover:opacity-80 active:scale-95",
                          btn.color
                        )}
                      >
                        <btn.icon className="w-3.5 h-3.5" />
                        {btn.label}
                      </button>
                    ))}
                  </div>
                  
                  <button 
                    disabled={!insightText.trim()}
                    onClick={() => {
                      alert(`Insight shared successfully with ${attachments.length} attachments!`);
                      setIsShareModalOpen(false);
                      setInsightText('');
                      setAttachments([]);
                    }}
                    className="px-6 py-2.5 bg-[#3B28CC] text-white text-[13px] font-bold rounded-full shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed active:scale-95"
                  >
                    Post Insight
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm space-y-3">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block px-1">Current Track</span>
          <h4 className="text-[17px] font-bold text-gray-900 px-1">MERN Stack Developer</h4>
          <div className="flex items-center justify-between pt-1">
            <span className="text-3xl font-black text-[#3B28CC] tracking-tight">85%</span>
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-full">+5%</span>
          </div>
        </div>
        <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm space-y-3">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block px-1">Active Circles</span>
          <h4 className="text-[17px] font-bold text-gray-900 px-1">12 Communities</h4>
          <div className="flex items-center justify-between py-1">
            <div className="flex -space-x-2.5">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-9 h-9 rounded-full border-[3px] border-white overflow-hidden bg-gray-100 shrink-0">
                  <img src={`https://picsum.photos/seed/circ${i}/100/100`} alt="User" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-full">+2%</span>
          </div>
        </div>
        <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm space-y-3">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block px-1">Weekly Engagement</span>
          <h4 className="text-[17px] font-bold text-gray-900 px-1">Top 5% Student</h4>
          <div className="flex items-center justify-between pt-1.5">
            <span className="text-[17px] font-bold text-[#3B28CC]">Gold Tier</span>
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-full">+1.2%</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-8">

        {/* Main Feed Column */}
        <div className="flex-1 space-y-6 min-w-0">
          {/* Feed Tabs */}
          <div className="flex bg-gray-100/60 p-[3px] rounded-full w-fit border border-gray-200/50">
            {['Feed', 'Circles', 'Alumni', 'Events'].map((tab, i) => (
              <button
                key={tab}
                className={`px-8 py-2.5 rounded-full text-[13px] font-bold transition-all ${i === 0 ? 'bg-white shadow-sm text-gray-900 border border-gray-100/50' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Posts Feed */}
          <div className="space-y-6">

            {/* Question Post */}
            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                    <img src="https://picsum.photos/seed/anjali/100/100" alt="Anjali" referrerPolicy="no-referrer" />
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="text-[15px] font-bold text-gray-900">Sudhanshu • <span className="text-[#3B28CC]">IIT Bombay</span></h5>
                    <p className="text-[11px] font-medium text-gray-500">Posted 2 hours ago</p>
                  </div>
                </div>
                <span className="px-3.5 py-1.5 bg-indigo-50/80 text-[#3B28CC] text-[10px] font-bold uppercase tracking-widest rounded-lg mt-1 shrink-0 hidden sm:block">Question</span>
              </div>
              <div className="space-y-3">
                <h3 className="text-[17px] font-bold text-gray-900 leading-snug">Career Question: What are the key skills needed for #ProductManagement in 2024?</h3>
                <p className="text-[14px] text-gray-500 leading-relaxed font-medium">
                  Seeking advice on transitioning from engineering to PM roles. Should I focus on certifications or build a side project first?
                </p>
              </div>
              <div className="flex items-center justify-between pt-5 border-t border-gray-100/80">
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 text-gray-400 hover:text-[#3B28CC] transition-all group">
                    <ThumbsUp className="w-4 h-4 fill-gray-300 group-hover:fill-indigo-300" />
                    <span className="text-[13px] font-bold text-gray-500 group-hover:text-[#3B28CC]">24</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-400 hover:text-[#3B28CC] transition-all group">
                    <MessageSquare className="w-4 h-4 fill-gray-300 group-hover:fill-indigo-300" />
                    <span className="text-[13px] font-bold text-gray-500 group-hover:text-[#3B28CC]">12 Answers</span>
                  </button>
                </div>
                <button className="px-5 py-2.5 h-10 bg-[#3B28CC] text-white text-[13px] font-bold rounded-full shadow-[0_4px_12px_rgba(59,40,204,0.25)] hover:bg-indigo-700 transition-all flex items-center justify-center">
                  Answer Thread
                </button>
              </div>
            </div>

            {/* Resource Post */}
            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                    <img src="https://picsum.photos/seed/yashika/100/100" alt="Yashika" referrerPolicy="no-referrer" />
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="text-[15px] font-bold text-gray-900">Yashika • <span className="text-[#64748b]">Senior Developer</span></h5>
                    <p className="text-[11px] font-medium text-gray-500">Shared a Resource</p>
                  </div>
                </div>
                <span className="px-3.5 py-1.5 bg-amber-50 text-amber-600 text-[10px] font-bold uppercase tracking-widest rounded-lg mt-1 shrink-0 hidden sm:block">Resource</span>
              </div>

              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 space-y-4 pt-1">
                  <h3 className="text-[17px] font-bold text-gray-900 leading-snug">System Design Cheatsheet for Interview Prep</h3>
                  <p className="text-[14px] text-gray-500 leading-relaxed font-medium">
                    A comprehensive guide covering load balancing, caching, and database sharding with practical diagrams.
                  </p>
                  <div className="pt-2">
                    <button className="flex items-center gap-2.5 px-5 py-2.5 h-10 bg-gray-50 text-gray-700 text-[11px] font-bold rounded-full border border-gray-200 hover:bg-gray-100 transition-all w-fit">
                      <Download className="w-3.5 h-3.5" /> Download PDF (4.2MB)
                    </button>
                  </div>
                </div>

                {/* Visual Document Card Preview */}
                <div className="w-full md:w-[200px] shrink-0 bg-[#dbe8e3] rounded-2xl p-6 flex flex-col items-center justify-center">
                  <div className="w-24 h-32 bg-white rounded-sm shadow-md border border-gray-200 flex flex-col p-2.5 gap-2 relative">
                    <div className="w-1/2 h-1 bg-gray-200 rounded-sm mx-auto"></div>
                    <div className="w-full h-[1px] bg-gray-100"></div>
                    <div className="w-full h-1 bg-gray-200 rounded-sm"></div>
                    <div className="w-full h-1 bg-gray-200 rounded-sm"></div>
                    <div className="w-3/4 h-1 bg-gray-200 rounded-sm"></div>
                    <div className="w-full h-[1px] bg-gray-100 my-1"></div>
                    <div className="w-full h-1 bg-gray-200 rounded-sm"></div>
                    <div className="w-full h-1 bg-gray-200 rounded-sm"></div>
                    <div className="w-3/4 h-1 bg-gray-200 rounded-sm"></div>

                    {/* Folded corner illusion */}
                    <div className="absolute top-0 right-0 w-3 h-3 bg-[#dbe8e3] border-b border-l border-gray-200/50 shadow-sm rounded-bl-sm"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Workshop Placeholer Post */}
            <div className="bg-[#e5e5e5] h-[280px] rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-6 left-6 px-3.5 py-1.5 bg-white text-[#3B28CC] text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">Live Workshop</div>
            </div>

          </div>
        </div>

        {/* Right Sidebar Column */}
        <div className="w-full xl:w-[320px] shrink-0 space-y-6">

          {/* Action Buttons */}
          <div className="space-y-4">
            <button className="w-full h-12 bg-[#3B28CC] text-white rounded-full text-[13px] font-bold shadow-[0_4px_12px_rgba(59,40,204,0.25)] hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
              <Plus className="w-4 h-4 shadow-sm rounded-full bg-white/20 p-0.5" /> Join New Circle
            </button>
            <button 
              onClick={() => setIsShareModalOpen(true)}
              className="w-full h-12 bg-gray-100/80 text-gray-900 rounded-full text-[13px] font-bold border border-gray-200/60 hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 fill-gray-900" /> Share Insight
            </button>
          </div>

          {/* AI Summary Block */}
          <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100/50 space-y-5">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#3B28CC] fill-[#3B28CC]" />
              <h3 className="text-[13px] font-bold text-[#3B28CC]">Weekly AI Summary</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5 pl-3 border-l-[1.5px] border-[#3B28CC]">
                <h5 className="text-[11px] font-bold text-gray-900 flex items-center gap-2">
                  New Internship Leads
                </h5>
                <p className="text-[11px] text-gray-500 leading-relaxed font-medium">3 new Frontend roles at NVIDIA and Razorpay matching your skills.</p>
              </div>
              <div className="space-y-1.5 pl-3 border-l-[1.5px] border-[#3B28CC]">
                <h5 className="text-[11px] font-bold text-gray-900 flex items-center gap-2">
                  Trending Topics
                </h5>
                <p className="text-[11px] text-gray-500 leading-relaxed font-medium">#SystemDesign and #Kubernetes are spiking in your circle.</p>
              </div>
            </div>
          </div>

          {/* Trending Alumni */}
          <div className="space-y-5 pt-2 px-2 bg-transparent">
            <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest pl-1">Trending Alumni</h3>
            <div className="space-y-5">
              {[
                { name: 'Rohan M.', role: 'at Microsoft', img: 'rohan' },
                { name: 'Sarah K.', role: 'at Google', img: 'sarah' }
              ].map(a => (
                <div key={a.name} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gray-100">
                      <img src={`https://picsum.photos/seed/${a.img}/100/100`} alt={a.name} referrerPolicy="no-referrer" />
                    </div>
                    <div className="space-y-0.5">
                      <h5 className="text-[13px] font-bold text-gray-900">{a.name}</h5>
                      <p className="text-[10px] text-gray-400 font-medium">{a.role}</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold text-[#3B28CC] tracking-wide hover:underline opacity-80 group-hover:opacity-100 pr-1">Connect</button>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full h-px bg-gray-200/60 my-4" />

          {/* Popular Circles */}
          <div className="space-y-5 px-2 bg-transparent">
            <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest pl-1">Popular Circles</h3>
            <div className="space-y-5">
              {[
                { name: 'DevOps Mastery', members: '2.4k active members', color: 'bg-[#e0e7ff] text-[#4f46e5]', icon: <Zap className="w-4 h-4 fill-current" /> },
                { name: 'Product Designers', members: '1.8k active members', color: 'bg-rose-100 text-rose-500', icon: <Share2 className="w-4 h-4" /> }
              ].map(c => (
                <div key={c.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mix-blend-multiply", c.color)}>
                      {c.icon}
                    </div>
                    <div className="space-y-0.5">
                      <h5 className="text-[13px] font-bold text-gray-900">{c.name}</h5>
                      <p className="text-[10px] text-gray-400 font-medium">{c.members}</p>
                    </div>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 mr-2 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
