import React from 'react';
import { 
  Map, 
  Search, 
  Bell, 
  Download, 
  RefreshCw, 
  CheckCircle2, 
  Play, 
  Clock, 
  ArrowRight,
  MessageCircle,
  Zap,
  Star,
  ExternalLink,
  ChevronRight,
  FileText,
  Github,
  Briefcase,
  Users,
  GraduationCap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Roadmap = () => {
  return (
    <div className="p-8 pb-16 space-y-8 max-w-[1400px] mx-auto bg-gray-50/30 min-h-screen">
      {/* Roadmap Tabs */}
      <div className="flex items-center justify-between border-b border-gray-200/60 pb-1">
        <div className="flex gap-8 px-2">
          {['My Roadmap', 'Job Board', 'Mentors', 'Community'].map((tab, i) => (
            <button 
              key={tab}
              className={`pb-4 text-[13px] font-bold transition-all relative ${i === 0 ? 'text-[#3B28CC]' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {tab}
              {i === 0 && <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#3B28CC] rounded-t-full" />}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        
        {/* Left Column (Navigation & Progress) */}
        <div className="w-full xl:w-[320px] shrink-0 space-y-6">
          
          {/* Progress Card */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-[15px]">Overall Progress</h3>
              <span className="text-[17px] font-black text-[#3B28CC]">45%</span>
            </div>
            <div className="w-full h-2.5 bg-gray-50 rounded-full overflow-hidden">
              <div className="h-full bg-[#3B28CC] rounded-full w-[45%]" />
            </div>
            <div className="flex items-start gap-2.5 text-[11px] text-gray-500 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> 
              <span className="leading-snug">You're ahead of 78% of<br/>peers!</span>
            </div>
          </div>

          {/* Phase Navigation */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 text-[15px] mb-2 px-1">Phase Navigation</h3>
            <div className="space-y-3">
              {[
                { id: 1, label: '1. Foundations', status: 'completed' },
                { id: 2, label: '2. Technical Skills', status: 'completed' },
                { id: 3, label: '3. Hands-On Practice', status: 'active' },
                { id: 4, label: '4. Portfolio Building', status: 'locked' },
                { id: 5, label: '5. Career Prep', status: 'locked' }
              ].map((p) => (
                <div key={p.id} className={cn(
                  "flex items-center gap-3 p-3.5 rounded-2xl transition-all cursor-pointer border border-transparent",
                  p.status === 'active' ? "bg-indigo-50/80 text-[#3B28CC]" : 
                  p.status === 'completed' ? "bg-emerald-50/50 text-emerald-700 hover:bg-emerald-50" : 
                  "text-gray-500 hover:bg-gray-50"
                )}>
                  <div className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center shrink-0",
                    p.status === 'completed' ? "bg-emerald-600 text-white" : 
                    p.status === 'active' ? "bg-[#3B28CC] text-white" : "bg-gray-500 text-white"
                  )}>
                    {p.status === 'completed' ? <CheckCircle2 className="w-3.5 h-3.5" /> : 
                     p.status === 'active' ? <Play className="w-2.5 h-2.5 fill-current ml-0.5" /> : 
                     <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                  {p.status === 'active' ? (
                     <span className="text-[13px] font-bold leading-tight max-w-[120px]">{p.label.split('.')[0]}.<br/>{p.label.split('.')[1].trim()}</span>
                  ) : (
                     <span className="text-[13px] font-medium tracking-tight">{p.label}</span>
                  )}
                  {p.status === 'active' && <ChevronRight className="w-4 h-4 ml-auto text-indigo-400" />}
                </div>
              ))}
            </div>
          </div>

          {/* Premium Support Sidebar Card */}
          <div className="bg-[#3B28CC] p-7 rounded-3xl text-white space-y-5 relative overflow-hidden group">
            <div className="absolute -bottom-4 -right-4 p-8 opacity-20 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-24 h-24" />
            </div>
            <div className="relative z-10 space-y-3">
              <h4 className="text-[17px] font-bold tracking-tight">Premium Support</h4>
              <p className="text-[11px] text-indigo-100/90 leading-relaxed font-medium pr-4">Chat with dedicated AI career coaches 24/7.</p>
              <button className="w-full bg-white text-[#3B28CC] py-3 mt-4 rounded-xl text-[13px] font-bold shadow-md hover:shadow-lg transition-all">
                Open Chat
              </button>
            </div>
          </div>
        </div>

        {/* Center Canvas */}
        <div className="flex-1 space-y-6 min-w-0">
          
          {/* Main Top Section */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <h3 className="font-bold text-gray-900 text-xl tracking-tight">AI Skill Roadmap</h3>
                <p className="text-[13px] text-gray-500 font-medium">Your personalized path to Data Science<br/>mastery</p>
              </div>
              <div className="flex gap-3">
                <button className="px-5 py-2.5 h-10 bg-gray-50 text-gray-700 text-[11px] font-bold rounded-2xl border border-gray-200 hover:bg-gray-100 transition-all">
                  Reset<br/>View
                </button>
                <button className="px-5 py-2.5 h-10 bg-gray-50 text-gray-700 text-[11px] font-bold rounded-2xl border border-gray-200 hover:bg-gray-100 transition-all">
                  Download<br/>PDF
                </button>
              </div>
            </div>

            {/* Tree Section */}
            <div className="relative h-[340px] bg-white rounded-3xl overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.02)] border border-gray-50 flex items-center justify-center -mx-2 sm:mx-0">
              
              <div className="relative w-full max-w-2xl h-full mt-10">
                {/* Connecting lines */}
                <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                  {/* Python to NLP */}
                  <path d="M 220 70 L 380 180" fill="none" stroke="#D1D5DB" strokeWidth="1.5" strokeDasharray="4 4" />
                  {/* Linear Algebra to NLP */}
                  <path d="M 520 70 L 380 180" fill="none" stroke="#D1D5DB" strokeWidth="1.5" strokeDasharray="4 4" />
                  {/* Line connecting right node to hidden beyond node? Example connection: */}
                  <path d="M 330 70 L 410 70" fill="none" stroke="#D1D5DB" strokeWidth="1.5" />
                </svg>

                {/* Nodes */}
                {/* Python Basics */}
                <div className="absolute top-[35px] left-[15%] p-3.5 px-5 bg-white rounded-full shadow-sm border-[1.5px] border-emerald-500/60 flex items-center gap-2.5">
                  <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-white shrink-0"><CheckCircle2 className="w-3.5 h-3.5" /></div>
                  <span className="text-[11px] font-bold text-gray-900 whitespace-nowrap">Python Basics</span>
                </div>

                {/* Linear Algebra */}
                <div className="absolute top-[35px] right-[15%] p-3.5 px-5 bg-white rounded-full shadow-sm border-[1.5px] border-emerald-500/60 flex items-center gap-2.5">
                  <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-white shrink-0"><CheckCircle2 className="w-3.5 h-3.5" /></div>
                  <span className="text-[11px] font-bold text-gray-900 whitespace-nowrap">Linear Algebra</span>
                </div>
                
                {/* Center Node: NLP Foundations */}
                <div className="absolute top-[180px] left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 px-8 bg-white rounded-[2rem] shadow-lg border-[2px] border-[#3B28CC] flex flex-col items-center justify-center gap-2.5 w-[200px] z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 bg-indigo-100 rounded-full flex items-center justify-center">
                      <div className="w-2.5 h-3 bg-[#3B28CC] rounded-sm flex items-center justify-center relative">
                        <div className="absolute -left-1 w-0.5 h-2 bg-[#3B28CC] opacity-60"></div>
                        <div className="absolute -right-1 w-0.5 h-2 bg-[#3B28CC] opacity-60"></div>
                      </div>
                    </div>
                    <span className="text-[13px] font-bold text-gray-900 whitespace-nowrap">NLP Foundations</span>
                  </div>
                  <p className="text-[9px] text-[#3B28CC] font-bold uppercase tracking-widest leading-none">In Progress</p>
                </div>

                {/* Bottom Left Node */}
                <div className="absolute bottom-[35px] pl-5 pr-4 py-3.5 bg-white rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4 left-[15%] w-[180px] justify-between">
                  <div className="space-y-2.5 w-full">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[11px] font-bold text-gray-900 whitespace-nowrap">BERT Models</span>
                      <div className="w-4 h-4 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                         <Star className="w-2.5 h-2.5 text-gray-400 fill-gray-400" />
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2.5 py-1.5 rounded-full w-fit">
                      <GraduationCap className="w-3 h-3" /> Advanced Course
                    </div>
                  </div>
                </div>

                {/* Bottom Right Node */}
                <div className="absolute bottom-[35px] pl-5 pr-4 py-3.5 bg-white rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4 right-[15%] w-[180px] justify-between">
                  <div className="space-y-2.5 w-full">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[11px] font-bold text-gray-900 whitespace-nowrap">Transformers</span>
                      <div className="w-4 h-4 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                         <Star className="w-2.5 h-2.5 text-gray-400" />
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-widest text-[#d97706] bg-amber-50 px-2.5 py-1.5 rounded-full w-fit">
                      <Zap className="w-3 h-3 fill-current" /> High Demand
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Phase Detailed List */}
          <div className="space-y-6">
            <div className="bg-white px-8 py-7 rounded-3xl border border-gray-100 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-[#3B28CC] rounded-full flex items-center justify-center text-white shadow-sm shrink-0">
                    <Search className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-gray-900 text-[15px]">Phase 3: Hands-On Practice</h4>
                    <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Premium Unlocked</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#3B28CC]">60% Complete</span>
              </div>

              <div className="space-y-4">
                {/* Completed Item */}
                <div className="flex items-center gap-4 p-5 bg-white rounded-[24px] border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <div className="w-6 h-6 bg-[#3B28CC] rounded-full flex items-center justify-center text-white shrink-0"><CheckCircle2 className="w-3.5 h-3.5" /></div>
                  <div className="flex-1 space-y-0.5">
                    <h5 className="text-[13px] font-bold text-gray-900">Build a Sentiment Analysis API</h5>
                    <p className="text-[11px] text-gray-500 font-medium">Connect to Twitter API and perform real-time analysis</p>
                  </div>
                </div>
                
                {/* Locked/Pending Item */}
                <div className="flex items-center gap-4 p-5 bg-white rounded-[24px] border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <div className="w-6 h-6 border-[1.5px] border-gray-200 rounded-md shrink-0 bg-gray-50/50" />
                  <div className="flex-1 space-y-0.5">
                    <h5 className="text-[13px] font-bold text-gray-900">Deploy a BERT model</h5>
                    <p className="text-[11px] text-gray-500 font-medium">Deploy using FastAPI and Docker to AWS EC2</p>
                  </div>
                  <span className="px-3 py-1.5 bg-gray-100 text-gray-500 text-[9px] font-bold uppercase tracking-widest rounded-lg self-start sm:self-center shrink-0">Task</span>
                </div>
              </div>
            </div>

            {/* Next Phase Card */}
            <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm opacity-60">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-100/80 rounded-2xl flex items-center justify-center text-gray-400 shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-[15px]">Phase 4: Portfolio Building</h4>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
               {/* Resume Polish Mini-card */}
               <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-3">
                 <div className="flex items-center gap-3">
                   <FileText className="w-4 h-4 text-[#3B28CC]" />
                   <h5 className="text-[13px] font-bold text-gray-900">Resume Polishing</h5>
                 </div>
                 <p className="text-[11px] text-gray-500 leading-relaxed font-medium">AI review of your existing resume based on target job roles.</p>
                 <button className="text-[11px] font-bold text-[#3B28CC] pt-1">Start Review</button>
               </div>

               {/* Github Opt Mini-card */}
               <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-3">
                 <div className="flex items-center gap-3">
                   <div className="text-[10px] font-black text-white bg-[#3B28CC] px-2 py-0.5 rounded-md self-center leading-none">&lt;/&gt;</div>
                   <h5 className="text-[13px] font-bold text-gray-900">GitHub Optimization</h5>
                 </div>
                 <p className="text-[11px] text-gray-500 leading-relaxed font-medium">Audit your repos and README files for recruiter visibility.</p>
                 <button className="text-[11px] font-bold text-[#3B28CC] pt-1">Connect GitHub</button>
               </div>
            </div>
          </div>
        </div>

        {/* Right Column (Analytics & Connections) */}
        <div className="w-full xl:w-[320px] shrink-0 space-y-6">
          
          {/* Advanced Analytics */}
          <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm space-y-8">
            <h3 className="font-bold text-gray-900 text-[15px]">Advanced Analytics</h3>
            <div className="space-y-6">
              {[
                { label: 'NLP & Models', value: 85, color: 'bg-[#3B28CC]' },
                { label: 'Backend Dev', value: 42, color: 'bg-[#3B28CC]' },
                { label: 'Data Engineering', value: 68, color: 'bg-[#3B28CC]' }
              ].map(item => (
                <div key={item.label} className="space-y-2">
                  <div className="flex justify-between text-[11px] font-bold">
                    <span className="text-gray-600">{item.label}</span>
                    <span className="text-[#3B28CC]">{item.value}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-50 rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-gray-50/80 rounded-2xl space-y-2 border border-gray-100">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest pl-0.5 block">AI Insights</span>
              <p className="text-[11px] text-gray-500 leading-relaxed italic font-medium">
                "Focus on model deployment to increase your hireability by 45% in current market."
              </p>
            </div>
          </div>

          {/* Market Connectivity */}
          <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="font-bold text-gray-900 text-[15px]">Market Connectivity</h3>
            
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-9 h-9 rounded-full border-[2px] border-white overflow-hidden bg-emerald-700 font-bold text-white flex items-center justify-center text-xs">
                    {/* Simplified placeholder visual for company logos using text instead to simulate design */}
                    <span className="text-[10px]">Co</span>
                  </div>
                ))}
                <div className="w-9 h-9 rounded-full border-[2px] border-white bg-gray-50 flex items-center justify-center text-[10px] font-bold text-gray-500">+12</div>
              </div>
            </div>
            
            <div className="space-y-1.5 pt-1">
              <h4 className="text-[15px] font-bold text-gray-900">15 companies</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed font-medium max-w-[180px]">Looking for your current skill set.</p>
            </div>
            <button className="w-full py-3 bg-white text-[#3B28CC] font-bold text-[13px] rounded-full border-2 border-indigo-100 hover:bg-indigo-50 hover:border-indigo-200 transition-all shadow-sm">
              View Matched Roles
            </button>
          </div>

          {/* Priority Mentorship */}
          <div className="bg-[#3B28CC] px-7 py-6 rounded-3xl text-white space-y-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <Star className="w-16 h-16 fill-current text-indigo-200" />
            </div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-10 h-10 bg-white/20 rounded-full flex flex-col items-center justify-center shrink-0">
                <div className="w-3.5 h-[3px] bg-white rounded-t-lg mb-0.5"></div>
                <div className="w-5 h-2 bg-white rounded-full"></div>
              </div>
              <div>
                <h4 className="font-bold text-[15px]">Priority Mentorship</h4>
              </div>
            </div>
            <p className="text-[10px] text-indigo-200 font-bold uppercase tracking-widest relative z-10">Skip the queue</p>
          </div>

          {/* Online Mentors Float Box */}
          <div className="bg-white p-4 px-5 rounded-3xl border border-gray-100 shadow-sm border-dashed">
             <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-bold text-gray-500">3 Mentors Online Now</span>
             </div>
             
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                    <img src="https://picsum.photos/seed/sarah/100/100" alt="Sarah" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold text-gray-900">Sarah L. @ Google</h5>
                    <p className="text-[9px] text-gray-400 font-medium mt-0.5">ML Specialist</p>
                  </div>
                </div>
                <MessageCircle className="w-4 h-4 text-[#3B28CC]" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
