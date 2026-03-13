import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { 
  Search, 
  Bell, 
  ChevronRight,
  Sparkles,
  Zap,
  Mic,
  Send,
  Paperclip,
  Plus,
  ArrowRight,
  ExternalLink,
  Download,
  CheckCircle2,
  Clock,
  TrendingUp,
  MoreHorizontal,
  MessageCircle,
  Share2,
  ThumbsUp
} from 'lucide-react';

import { NAV_ITEMS, SECONDARY_NAV, type Page } from './constants';
import { chatWithGemini, generateSpeech, transcribeAudio } from './services/gemini';
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import Challenges from './components/Challenges';
import Community from './components/Community';
import ResumeAnalyzer from './components/ResumeAnalyzer';
import Roadmap from './components/Roadmap';
import AIHelper from './components/AIHelper';

// --- Utility ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Sidebar = ({ currentPage, onPageChange }: { currentPage: Page, onPageChange: (p: Page) => void }) => (
  <aside className="w-64 border-r border-gray-100 flex flex-col h-screen bg-white sticky top-0">
    <div className="p-6 flex items-center gap-3">
      <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
        <Sparkles className="text-white w-6 h-6" />
      </div>
      <h1 className="text-xl font-bold tracking-tight text-gray-900">CareerTech</h1>
    </div>

    <nav className="flex-1 px-4 py-4 space-y-1">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => onPageChange(item.id as Page)}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
            currentPage === item.id 
              ? "bg-indigo-50 text-indigo-600 font-medium shadow-sm" 
              : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
          )}
        >
          <item.icon className={cn("w-5 h-5", currentPage === item.id ? "text-indigo-600" : "text-gray-400 group-hover:text-gray-600")} />
          {item.label}
          {item.id === 'challenges' && (
            <span className="ml-auto bg-indigo-100 text-indigo-600 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">New</span>
          )}
        </button>
      ))}
    </nav>

    <div className="px-4 py-6 border-t border-gray-50 space-y-1">
      {SECONDARY_NAV.map((item) => (
        <button
          key={item.id}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all"
        >
          <item.icon className="w-5 h-5 text-gray-400" />
          {item.label}
        </button>
      ))}
    </div>
  </aside>
);

const Header = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <header className="flex items-center justify-between p-8 bg-white/80 backdrop-blur-md sticky top-0 z-10">
    <div>
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      {subtitle && <p className="text-gray-500 text-sm mt-1">{subtitle}</p>}
    </div>
    <div className="flex items-center gap-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search resources..." 
          className="pl-10 pr-4 py-2 bg-gray-50 border-none rounded-full text-sm focus:ring-2 focus:ring-indigo-500 w-64 transition-all"
        />
      </div>
      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-all relative">
        <Bell className="w-5 h-5" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
      </button>
      <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-white shadow-sm overflow-hidden">
        <img src="https://picsum.photos/seed/user123/100/100" alt="Avatar" referrerPolicy="no-referrer" />
      </div>
    </div>
  </header>
);

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard onNavigateProfile={() => setCurrentPage('profile')} />;
      case 'profile': return <Profile />;
      case 'ai-helper': return <AIHelper />;
      case 'resume-analyzer': return <ResumeAnalyzer />;
      case 'roadmap': return <Roadmap />;
      case 'community': return <Community />;
      case 'challenges': return <Challenges />;
      default: return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-88px)] text-gray-400 space-y-4">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
            <Clock className="w-10 h-10" />
          </div>
          <h3 className="text-lg font-medium">Page Under Development</h3>
          <p className="text-sm">We're working hard to bring you the {currentPage} experience.</p>
          <button 
            onClick={() => setCurrentPage('dashboard')}
            className="text-indigo-600 font-bold text-sm"
          >
            Back to Dashboard
          </button>
        </div>
      );
    }
  };

  return (
    <div className="flex min-h-screen bg-white font-sans text-gray-900">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <main className="flex-1 overflow-y-auto">
        <Header 
          title={NAV_ITEMS.find(i => i.id === currentPage)?.label || 'CareerTech'} 
          subtitle={currentPage === 'dashboard' ? "Welcome back, Naman! You're making great progress." : undefined}
        />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
