import React, { useState } from 'react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { 
  User, 
  Share2, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  Trophy, 
  Briefcase,
  ExternalLink,
  Calendar,
  Zap,
  Star,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Award,
  BookOpen,
  Code2,
  GraduationCap,
  ChevronRight,
  Download,
  Edit2,
  Sparkles,
  Clock,
  Plus
} from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Profile = () => {
  const [isRecruiterView, setIsRecruiterView] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  const downloadResume = async () => {
    const input = document.getElementById('resume-content');
    if (!input) return;

    try {
      setIsGenerating(true);
      
      const dataUrl = await toPng(input, {
        quality: 1.0,
        pixelRatio: 2,
        backgroundColor: '#f9fafb'
      });

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [input.offsetWidth, input.offsetHeight]
      });

      pdf.addImage(dataUrl, 'PNG', 0, 0, input.offsetWidth, input.offsetHeight);
      pdf.save('Sahil_Basu_Profile.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-8 pb-16 space-y-8 max-w-7xl mx-auto">
      {/* Profile Header */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col xl:flex-row items-center justify-between gap-8 h-auto xl:h-36">
        
        <div className="flex flex-col sm:flex-row items-center gap-6 self-start xl:self-center">
          <div className="relative shrink-0">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-[6px] border-indigo-50">
              <img src="https://picsum.photos/seed/sahil/200/200" alt="Sahil Basu" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-500 border-[3px] border-white rounded-full" />
          </div>
          
          <div className="text-center sm:text-left space-y-1 sm:space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">Sahil Basu</h2>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-100/50 text-indigo-700 text-[10px] sm:text-xs font-bold uppercase tracking-wide rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 fill-indigo-700 text-white" /> AI Verified
              </span>
            </div>
            <p className="text-gray-500 font-medium text-sm sm:text-base">B.Tech in Information Technology, BPIT Delhi | Batch of 2028</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 pt-1">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <Briefcase className="w-4 h-4 text-gray-400" /> Grandmaster on Codeforces
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <Trophy className="w-4 h-4 text-gray-400" /> Dean's List 2024
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3 w-full xl:w-auto h-full justify-center">
          <div className="flex justify-center xl:justify-end gap-3 w-full">
            <button className="px-6 py-3 min-w-[120px] bg-white text-gray-700 text-sm font-bold rounded-full border border-gray-200 hover:bg-gray-50 transition-all flex justify-center items-center gap-2 shadow-sm">
              <ExternalLink className="w-4 h-4" /> Share
            </button>
            <button 
              onClick={downloadResume}
              disabled={isGenerating}
              className="px-6 py-3 min-w-[140px] bg-[#3B28CC] hover:bg-indigo-700 text-white text-sm font-bold rounded-full shadow-md transition-all flex justify-center items-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" /> Resume
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div id="resume-content" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Academic Performance */}
          <div className="bg-white px-8 py-6 rounded-3xl border border-gray-100 shadow-sm space-y-8">
            <div className="flex items-center justify-between border-b border-gray-50 pb-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                </div>
                Academic Performance
              </h3>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Registrar Verified</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Current CGPA', value: '9.2', color: 'text-indigo-600', bg: 'bg-indigo-50/50' },
                { label: 'Major GPA', value: '9.5', color: 'text-gray-900', bg: 'bg-gray-50' },
                { label: 'Completed', value: '6/8', sub: 'Sem', color: 'text-gray-900', bg: 'bg-gray-50' },
                { label: 'Credits', value: '120', color: 'text-gray-900', bg: 'bg-gray-50' }
              ].map(stat => (
                <div key={stat.label} className={cn("space-y-1 p-4 rounded-2xl flex flex-col justify-center", stat.bg)}>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">{stat.label}</p>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className={cn("text-3xl font-black leading-none", stat.color)}>{stat.value}</span>
                    {stat.sub && <span className="text-xs font-bold text-gray-400 leading-none">{stat.sub}</span>}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-end gap-3 h-32 pt-4">
              {[0.4, 0.5, 0.48, 0.8, 0.75, 0.9].map((h, i) => (
                <div key={i} className="flex-1 space-y-2 h-full flex flex-col justify-end">
                  <div className={cn("w-full rounded-t-xl transition-all", i === 5 ? "bg-[#3B28CC]" : "bg-indigo-300/60")} style={{ height: `${h * 100}%` }} />
                  <p className="text-[10px] font-bold text-gray-400 text-center uppercase">Sem {i + 1}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 text-[10px] text-gray-500 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Verified through university registrar API integration • Last updated: 2 days ago
              </div>
              <button className="flex items-center justify-center gap-1.5 px-4 h-8 bg-indigo-50 text-[#3B28CC] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-indigo-100 transition-all shadow-sm cursor-pointer">
                <Plus className="w-3.5 h-3.5" /> ADD
              </button>
            </div>
          </div>

          {/* Skill Set */}
          <div className="bg-white px-8 py-6 rounded-[2rem] border border-gray-100 shadow-sm space-y-8">
            <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg border-b border-gray-50 pb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                <Zap className="w-4 h-4 text-indigo-600 fill-current" />
              </div> 
              Skill Set
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Core Technical</h5>
                <div className="flex flex-wrap gap-2.5">
                  {['React.js', 'Node.js', 'Python', 'TypeScript'].map(s => (
                    <span key={s} className="px-5 py-2 bg-indigo-50/80 text-[#3B28CC] text-sm font-bold rounded-full border border-indigo-100/50">{s}</span>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 pl-1">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Soft Skills</h5>
                  <span className="text-[10px] font-bold text-[#3B28CC] italic bg-indigo-50 px-2 py-0.5 rounded-md">AI-VERIFIED</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {['Leadership', 'Communication'].map(s => (
                    <span key={s} className="px-5 py-2 bg-emerald-50/50 text-emerald-600 text-sm font-bold rounded-full border border-emerald-100 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" /> {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <button className="flex items-center justify-center gap-1.5 px-4 h-8 bg-indigo-50 text-[#3B28CC] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-indigo-100 transition-all shadow-sm cursor-pointer">
                <Plus className="w-3.5 h-3.5" /> ADD
              </button>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-indigo-600" />
                </div>
                Projects & Works
              </h3>
              <button className="text-sm font-bold text-[#3B28CC] hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { title: 'AI Resume Parser', desc: 'Built a multi-modal parser using OpenAI GPT-4 to extract structured data from...', tags: ['Python', 'LLM'] },
                { title: 'Distributed Task Queue', desc: 'A high-performance task scheduling system built with Go and Redis.', tags: ['Golang', 'Redis'] }
              ].map(p => (
                <div key={p.title} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition-all">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-gray-900 text-[15px] flex items-center gap-2">
                      {p.title} 
                    </h4>
                    <div className="w-5 h-5 bg-[#3B28CC] rounded-md flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                  <p className="text-[13px] text-gray-500 leading-relaxed font-medium">{p.desc}</p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-2">
                      {p.tags.map(t => <span key={t} className="px-2.5 py-1 bg-gray-50 text-gray-600 text-[10px] font-bold uppercase rounded-md border border-gray-100">{t}</span>)}
                    </div>
                    <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 cursor-pointer">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-2 mt-2">
              <button className="flex items-center justify-center gap-1.5 px-4 h-8 bg-indigo-50 text-[#3B28CC] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-indigo-100 transition-all shadow-sm cursor-pointer">
                <Plus className="w-3.5 h-3.5" /> ADD
              </button>
            </div>
          </div>
          
          {/* Courses & Certifications */}
          <div className="space-y-6 pt-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-indigo-600" />
              </div>
              Courses & Certifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { title: 'Microsoft AI Camp', desc: 'Issued Oct 2023', icon: Sparkles, iconBg: 'bg-blue-50', iconColor: 'text-blue-500' },
                { title: 'AWS Certified Developer', desc: 'Associate Level • 2024', icon: Zap, iconBg: 'bg-orange-50', iconColor: 'text-orange-500' }
              ].map((c, i) => (
                <div key={i} className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", c.iconBg)}>
                    <c.icon className={cn("w-6 h-6", c.iconColor)} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-[13px]">{c.title}</h4>
                    <p className="text-[11px] text-gray-500 font-medium">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-2 mt-2">
              <button className="flex items-center justify-center gap-1.5 px-4 h-8 bg-indigo-50 text-[#3B28CC] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-indigo-100 transition-all shadow-sm cursor-pointer">
                <Plus className="w-3.5 h-3.5" /> ADD
              </button>
            </div>
          </div>

        </div>

        <div className="space-y-6">
          {/* Recruiter View Toggle */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
            <span className="text-[15px] font-bold text-gray-800">View as Recruiter</span>
            <div 
              onClick={() => setIsRecruiterView(!isRecruiterView)}
              className={cn(
                "w-12 h-6 rounded-full relative p-[2px] cursor-pointer shadow-inner transition-colors duration-300",
                isRecruiterView ? "bg-[#3B28CC]" : "bg-gray-200"
              )}
            >
              <div 
                className={cn(
                  "w-[20px] h-[20px] bg-white rounded-full absolute shadow-sm transition-transform duration-300",
                  isRecruiterView ? "right-[2px]" : "left-[2px]"
                )} 
              />
            </div>
          </div>

          {/* Recruiter Actions */}
          {isRecruiterView && (
            <div className="space-y-3">
              <button className="w-full py-3.5 bg-gray-50 text-gray-900 font-bold rounded-full border border-gray-200 flex items-center justify-center gap-2 hover:bg-gray-100 transition-all text-[15px] shadow-sm">
                <Clock className="w-5 h-5 -mt-0.5" /> Schedule Interview
              </button>
              <button className="w-full py-3.5 bg-[#3B28CC] text-white font-bold rounded-full shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 text-[15px]">
                <Mail className="w-5 h-5 -mt-0.5" /> Contact Student
              </button>
            </div>
          )}

          {/* Job Readiness Score */}
          <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm space-y-8 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-50 rounded-full" />
            <h3 className="font-bold text-gray-900 relative z-10 text-lg">Job Readiness Score</h3>
            
            <div className="relative w-40 h-40 mx-auto">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="68" fill="transparent" stroke="#F3F4F6" strokeWidth="12" />
                <circle cx="80" cy="80" r="68" fill="transparent" stroke="#3B28CC" strokeWidth="12" strokeDasharray={427.04} strokeDashoffset={427.04 * (1 - 0.88)} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-gray-900">88%</span>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">Excellent</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold items-end">
                <span className="text-gray-900 text-[13px]">Technical Assessment</span>
                <span className="text-[#3B28CC] text-sm">94%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#3B28CC] rounded-full w-[94%]" />
              </div>
            </div>
          </div>

          {/* Winning List */}
          <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm space-y-5">
            <h3 className="font-bold text-gray-900 flex items-center gap-2 text-lg border-b border-gray-50 pb-3">
              <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                <Trophy className="w-4 h-4 text-orange-500" /> 
              </div>
              Winning List
            </h3>
            
            <div className="flex gap-4">
              <div className="flex flex-col items-center pt-2">
                <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center shadow-sm">
                  <Star className="w-5 h-5 text-orange-400 fill-current" />
                </div>
              </div>
              <div className="pt-2">
                <h5 className="text-[13px] font-bold text-gray-900 mb-0.5">1st Runner Up</h5>
                <p className="text-[11px] text-gray-500 font-medium">Google HashCode 2023</p>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm space-y-6">
            <h3 className="font-bold text-gray-900 text-lg border-b border-gray-50 pb-3">Work Experience</h3>
            <div className="relative pl-7 pb-2 mt-2">
              <div className="absolute left-[5px] top-2 bottom-0 w-0.5 bg-gray-100" />
              <div className="relative">
                <div className="absolute -left-[27px] top-1.5 w-3 h-3 bg-[#3B28CC] rounded-full shadow-sm" />
                <h5 className="text-[13px] font-bold text-gray-900">Software Engineer Intern</h5>
                <p className="text-[11px] text-gray-500 font-medium">Big Tech Co • 6 months</p>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">Worked on the Video Ads Ranking team improving ML pipelines.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
