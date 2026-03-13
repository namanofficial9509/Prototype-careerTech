import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  History, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  Zap,
  Sparkles,
  ChevronRight,
  Target,
  Briefcase,
  Search,
  Download,
  X,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const ResumeAnalyzer = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert("File size exceeds 5MB limit");
      return;
    }
    
    setUploadedFile(file);
    setIsUploading(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsUploading(false);
    }, 2000);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const resetUpload = (e: React.MouseEvent) => {
    e.stopPropagation();
    setUploadedFile(null);
    setIsUploading(false);
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-gray-900">Resume Analyzer</h2>
          <p className="text-gray-500">Optimize your resume for your target job description using AI-powered insights.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-white text-gray-700 font-bold rounded-2xl border border-gray-100 flex items-center gap-2 hover:bg-gray-50 transition-all">
            <History className="w-4 h-4" /> History
          </button>
          <button className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
            <RefreshCw className="w-4 h-4" /> Recalculate Score
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <Upload className="w-5 h-5 text-indigo-600" /> Upload Resume
          </h3>
          <div 
            onClick={triggerFileUpload}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={cn(
              "border-2 border-dashed rounded-[32px] p-12 text-center space-y-4 transition-all cursor-pointer group relative overflow-hidden",
              isDragging ? "border-indigo-400 bg-indigo-50/50" : "border-gray-100 hover:border-indigo-200"
            )}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={onFileChange} 
              className="hidden" 
              accept=".pdf,.docx"
            />
            
            {isUploading ? (
              <div className="space-y-4 py-4">
                <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto">
                  <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Analyzing Resume...</p>
                  <p className="text-xs text-gray-400 mt-1">Extracting keywords and insights</p>
                </div>
              </div>
            ) : uploadedFile ? (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{uploadedFile.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB • Ready for analysis</p>
                </div>
                <button 
                  onClick={resetUpload}
                  className="px-4 py-2 bg-gray-50 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl text-[10px] font-bold transition-all flex items-center gap-2 mx-auto"
                >
                  <X className="w-3 h-3" /> Remove File
                </button>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-indigo-50 transition-all">
                  <FileText className="w-8 h-8 text-gray-300 group-hover:text-indigo-400 transition-all" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Drag and drop your PDF or DOCX file here</p>
                  <p className="text-xs text-gray-400 mt-1">Maximum file size: 5MB</p>
                </div>
              </>
            )}
          </div>

          <AnimatePresence>
            {uploadedFile && !isUploading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="pt-2"
              >
                <button 
                  onClick={() => alert("Starting detailed analysis...")}
                  className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" /> Analyze Resume
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Target Job Description */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-600" /> Target Job Description
            </h3>
            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded uppercase">High Quality Data</span>
          </div>
          <div className="bg-gray-50 p-6 rounded-[32px] min-h-[180px]">
            <p className="text-sm text-gray-600 leading-relaxed">
              Software Engineer Intern (Frontend) - We are looking for a student proficient in React, Tailwind CSS, and modern JavaScript. Experience with TypeScript and testing frameworks like Jest is a huge plus. Must be able to deliver high-quality, readable code and collaborate within an agile team environment...
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* ATS Score */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-6 text-center">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">ATS Compatibility Score</h3>
          <div className="relative w-40 h-40 mx-auto">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="80" cy="80" r="70" fill="transparent" stroke="#F3F4F6" strokeWidth="10" />
              <circle cx="80" cy="80" r="70" fill="transparent" stroke="#4F46E5" strokeWidth="10" strokeDasharray={439.6} strokeDashoffset={439.6 * (1 - 0.78)} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-gray-900">78<span className="text-lg text-gray-400">/100</span></span>
              <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full mt-2">GOOD MATCH</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed px-4">
            Your resume is well-optimized but could benefit from more specific technical keywords.
          </p>
        </div>

        {/* Analysis Overview */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-8">
          <h3 className="font-bold text-gray-900">Analysis Overview</h3>
          <div className="space-y-6">
            {[
              { label: 'Keyword Match', value: 82, color: 'bg-indigo-600' },
              { label: 'Impact Factor', value: 65, color: 'bg-orange-400' },
              { label: 'Readability', value: 90, color: 'bg-emerald-500' },
              { label: 'Formatting', value: 95, color: 'bg-emerald-500' }
            ].map(item => (
              <div key={item.label} className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-400">{item.label}</span>
                  <span className="text-gray-900">{item.value}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Gap Matrix */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-8">
          <h3 className="font-bold text-gray-900">Skill Gap Matrix</h3>
          <div className="space-y-6">
            <div className="space-y-4">
              <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Matching Skills</h5>
              <div className="flex flex-wrap gap-2">
                {['React', 'Tailwind CSS', 'JavaScript', 'Agile'].map(s => (
                  <span key={s} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-lg border border-emerald-100">{s}</span>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Missing Keywords</h5>
              <div className="flex flex-wrap gap-2">
                {['TypeScript', 'Jest', 'AWS'].map(s => (
                  <span key={s} className="px-3 py-1.5 bg-rose-50 text-rose-700 text-[10px] font-bold rounded-lg border border-rose-100">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recruiter Insight */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-gray-900">Recruiter Insight</h3>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-gray-600 leading-relaxed">
              Your "Experience" section lacks <span className="font-bold text-gray-900">quantifiable achievements</span>. Recruiters spend only 6 seconds on average per resume; metrics like percentages and team sizes help you stand out immediately.
            </p>
            <div className="p-4 bg-indigo-50/50 rounded-2xl border-l-4 border-indigo-600">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Quick Fix</span>
              <p className="text-xs text-gray-500 mt-1 italic leading-relaxed">
                "Try rephrasing 'Helped with project' to 'Spearheaded project X leading to a 15% increase in team efficiency'."
              </p>
            </div>
          </div>
        </div>

        {/* AI Bullet Point Optimizer */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-600" /> AI Bullet Point Optimizer
            </h3>
            <span className="text-[10px] text-gray-400 italic">Based on top-tier engineering CVs</span>
          </div>
          <div className="space-y-4">
            {[
              { 
                current: '"Worked on the frontend of a web app using React and managed bugs."', 
                suggested: '"Engineered responsive UI components using React, improving user performance by 25% and resolving 40+ critical bugs."'
              },
              {
                current: '"Helped my team finish the project ahead of schedule."',
                suggested: '"Collaborated in an Agile environment to deliver project milestones 2 weeks ahead of schedule."'
              }
            ].map((item, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-2xl space-y-1">
                  <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Current</span>
                  <p className="text-[10px] text-gray-500 italic">{item.current}</p>
                </div>
                <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 space-y-1 relative group">
                  <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border border-indigo-100 flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-indigo-600" />
                  </div>
                  <span className="text-[8px] font-bold text-indigo-600 uppercase tracking-widest">AI Suggested</span>
                  <p className="text-[10px] text-gray-700 font-medium leading-relaxed">{item.suggested}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full py-4 bg-gray-50 text-gray-700 text-xs font-bold rounded-2xl border border-gray-100 hover:bg-gray-100 transition-all">
            Generate More Suggestions
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;
