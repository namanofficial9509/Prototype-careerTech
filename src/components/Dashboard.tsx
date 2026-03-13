import React from 'react';
import {
  TrendingUp,
  Sparkles,
  Clock,
  ArrowRight,
  Trophy,
  CheckCircle2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Dashboard = ({ onNavigateProfile }: { onNavigateProfile?: () => void }) => (
  <div className="p-8 space-y-8 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6">
        <div className="relative w-20 h-20 shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="40" cy="40" r="32" fill="transparent" stroke="#F3F4F6" strokeWidth="8" />
            <circle cx="40" cy="40" r="32" fill="transparent" stroke="#4F46E5" strokeWidth="8" strokeDasharray={201.06} strokeDashoffset={201.06 * (1 - 0.75)} strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-bold text-gray-900">75%</span>
          </div>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Readiness Score</span>
          <h4 className="text-xl font-bold text-gray-900">Intermediate</h4>
          <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs pt-1 w-full whitespace-nowrap">
            <TrendingUp className="w-4 h-4" />
            <span>+4% this week</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Current Goal</span>
        <h4 className="font-bold text-gray-900">Software Engineering ...</h4>
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div className="bg-indigo-600 h-full w-[65%] rounded-full"></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>Progress</span>
          <span>65%</span>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
        <div>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Profile Completion</span>
          <h4 className="font-bold text-gray-900 mt-2">Almost there!</h4>
        </div>
        <button
          onClick={onNavigateProfile}
          className="text-indigo-600 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all w-fit"
        >
          Complete Profile <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 rounded-lg">
                <TrendingUp className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="font-bold text-gray-900">Skill Gap Analysis</h3>
            </div>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded uppercase">AI Insights</span>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Strengths</h5>
              <div className="flex flex-wrap gap-2">
                {['JavaScript ES6+', 'React Hooks', 'UI Design', 'Tailwind CSS'].map(s => (
                  <span key={s} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-lg border border-emerald-100">{s}</span>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Missing Skills</h5>
              <div className="flex flex-wrap gap-2">
                {['Docker', 'AWS Lambda', 'Testing (Jest)'].map(s => (
                  <span key={s} className="px-3 py-1.5 bg-rose-50 text-rose-700 text-xs font-medium rounded-lg border border-rose-100">{s}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-2xl flex gap-4 items-start">
            <div className="p-2 bg-white rounded-xl shadow-sm">
              <Sparkles className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h6 className="text-sm font-bold text-gray-900">Hidden Gaps</h6>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed italic">
                "You have learned <span className="font-bold text-gray-700">Docker</span> theoretically but have not applied it in any project. Suggest building a containerized deployment flow."
              </p>
            </div>
          </div>
        </div>

        <div className="bg-indigo-600 p-8 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform">
            <Sparkles className="w-32 h-32 text-white" />
          </div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="max-w-md space-y-4">
              <div className="flex items-center gap-2 text-indigo-100">
                <Sparkles className="w-5 h-5" />
                <span className="text-sm font-medium">AI Mentor Recommendation</span>
              </div>
              <h3 className="text-xl font-bold text-white leading-snug">Based on your target role as a Software Engineer, we recommend assessing your Backend Architecture knowledge to boost your Readiness Score by 12%.</h3>
            </div>
            <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              Start
              <br />
              Assessment
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Weekly Activity */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-8">
              <h3 className="font-bold text-gray-900 text-lg leading-tight w-1/3">Weekly<br />Activity</h3>
              <div className="flex items-center gap-4">
                <span className="text-[9px] font-bold text-gray-900 uppercase tracking-widest text-right max-w-[120px] leading-snug">Send daily progress via WhatsApp</span>
                <div className="w-12 h-6 bg-emerald-400 rounded-full relative cursor-pointer shadow-inner">
                  <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div>
                </div>
              </div>
            </div>
            <div className="h-36 flex items-end justify-between gap-3 px-2">
              {[
                { day: 'M', height: '35%', active: false },
                { day: 'T', height: '50%', active: false },
                { day: 'W', height: '25%', active: false },
                { day: 'T', height: '65%', active: false },
                { day: 'F', height: '100%', active: true },
                { day: 'S', height: '45%', active: false },
                { day: 'S', height: '40%', active: false },
              ].map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-4 flex-1 h-full justify-end">
                  <div
                    className={cn(
                      "w-full rounded-t-lg transition-all",
                      d.active ? "bg-indigo-600 shadow-md" : "bg-gray-100"
                    )}
                    style={{ height: d.height }}
                  ></div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recruiter Connect */}
          <div className="bg-[#0B1120] p-6 rounded-3xl shadow-lg relative overflow-hidden flex flex-col justify-between">
            {/* Background Pattern */}
            <div className="absolute -bottom-12 -right-12 opacity-20 pointer-events-none">
              <svg width="150" height="150" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="25" width="100" height="100" rx="20" transform="rotate(45 25 25)" stroke="white" strokeWidth="15" />
                <rect x="50" y="50" width="100" height="100" rx="20" transform="rotate(45 50 50)" stroke="white" strokeWidth="15" />
              </svg>
            </div>

            <div className="relative z-10 space-y-6">
              <div className="flex items-start justify-between">
                <h3 className="font-bold text-white text-lg leading-tight">Recruiter<br />Connect</h3>
                <div className="border border-rose-500/30 bg-rose-500/10 px-3 py-1 rounded-lg">
                  <span className="text-[9px] font-bold text-rose-400 uppercase tracking-widest block leading-tight">Status:</span>
                  <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block leading-tight">Ineligible</span>
                </div>
              </div>

              <p className="text-xs text-gray-400 leading-relaxed pr-6 relative z-10 font-medium">
                You've not unlocked visibility top tech companies. To maintain this buy Premium then keep participating in weekly coding challenges.
              </p>
            </div>

            <button className="relative z-10 w-full bg-white/5 hover:bg-white/10 text-white py-3 rounded-2xl font-bold backdrop-blur-md transition-all text-sm border border-white/10 mt-6 shadow-inner">
              Join Challenges
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <h3 className="font-bold text-gray-900">Critical Reminders</h3>
          <div className="space-y-4">
            <div className="flex gap-4 items-start p-4 hover:bg-gray-50 rounded-2xl transition-all cursor-pointer border border-transparent hover:border-gray-100">
              <div className="p-3 bg-orange-50 rounded-2xl">
                <Clock className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-gray-900">Application deadlines</h5>
                <p className="text-xs text-gray-500 mt-1">2 programs closing this weekend</p>
                <button className="text-[10px] font-bold text-gray-400 mt-2 flex items-center gap-1">View List <ArrowRight className="w-3 h-3" /></button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Challenges</h3>
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">Upcoming</span>
          </div>
          <div className="space-y-4">
            {[
              { name: 'Google Hash Code', date: 'Oct 24', status: 'JOIN' },
              { name: 'Data Science Sprint', date: 'Nov 02', status: 'VIEW' }
            ].map(c => (
              <div key={c.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div>
                  <h5 className="text-sm font-bold text-gray-900">{c.name}</h5>
                  <p className="text-[10px] text-gray-400 mt-1 flex items-center gap-1"><Clock className="w-3 h-3" /> Deadline: {c.date}</p>
                </div>
                <button className={cn(
                  "text-[10px] font-bold px-3 py-1 rounded-lg transition-all",
                  c.status === 'JOIN' ? "bg-indigo-600 text-white shadow-md" : "bg-white text-gray-600 border border-gray-100"
                )}>{c.status}</button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-3xl border border-dashed border-gray-200 text-center space-y-6">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8 text-indigo-600" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900">Upgrade to Premium</h4>
            <p className="text-xs text-gray-500 mt-2 italic">Unlock your tomorrow</p>
          </div>
          <ul className="text-left space-y-3">
            {['Advanced Career Roadmap', 'Unlimited AI Mock Interviews', 'Verified Recruiter Referrals'].map(f => (
              <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" /> {f}
              </li>
            ))}
          </ul>
          <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all">
            Go Premium
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default Dashboard;
