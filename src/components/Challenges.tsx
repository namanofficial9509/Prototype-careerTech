import React from 'react';
import { 
  Trophy, 
  Clock, 
  Users, 
  ArrowRight, 
  ExternalLink,
  Search,
  Zap,
  Settings,
  Star,
  ChevronRight,
  CheckCircle2,
  Flame,
  Target,
  TrendingUp,
  ChevronDown,
  Banknote,
  Briefcase
} from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Challenges = () => {
  return (
    <div className="p-8 pb-16 space-y-8 max-w-[1400px] mx-auto bg-gray-50/30 min-h-screen">
      
      {/* Featured Challenge Banner */}
      <div className="bg-[#0f111a] rounded-[32px] p-10 relative overflow-hidden text-white shadow-xl">
        <div className="absolute top-0 right-10 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="text-[140px] font-black tracking-tighter leading-none absolute -right-20 top-1/2 -translate-y-1/2 select-none text-center">
            AI<br/>NATURAL
          </div>
        </div>
        
        <div className="relative z-10 space-y-7 max-w-2xl pl-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#3B28CC] rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
            <Star className="w-3.5 h-3.5 fill-white" /> Featured Challenge
          </div>
          <h2 className="text-[42px] font-black tracking-tight leading-[1.1]">
            Global AI Innovation Hackathon 2024
          </h2>
          <p className="text-[17px] text-gray-300 font-medium">
            Win <span className="text-white font-bold">$5,000</span> + Google Referral. Join the world's most elite AI challenge.
          </p>
          
          <div className="flex gap-4 py-2">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl w-20 h-20 flex flex-col items-center justify-center border border-white/5 shadow-inner">
              <div className="text-[26px] font-black">03</div>
              <div className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mt-0.5">Days</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl w-20 h-20 flex flex-col items-center justify-center border border-white/5 shadow-inner">
              <div className="text-[26px] font-black">14</div>
              <div className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mt-0.5">Hours</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl w-20 h-20 flex flex-col items-center justify-center border border-white/5 shadow-inner">
              <div className="text-[26px] font-black">25</div>
              <div className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mt-0.5">Mins</div>
            </div>
          </div>
          
          <button className="bg-[#3B28CC] hover:bg-indigo-700 text-white px-8 py-3.5 rounded-full font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-indigo-500/25">
            Register Now <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-8">
        <div className="flex-1 space-y-6 min-w-0">
          {/* Tabs */}
          <div className="flex items-center justify-between pb-2">
            <div className="flex bg-white shadow-sm border border-gray-100 p-1 rounded-full">
              {['Live', 'Upcoming', 'Past'].map((tab, i) => (
                <button 
                  key={tab}
                  className={`px-8 py-2.5 rounded-full text-[13px] font-bold transition-all ${i === 0 ? 'bg-white shadow-sm text-[#3B28CC] border border-gray-100/50' : 'text-gray-500 hover:text-gray-700 bg-transparent'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-[13px] text-gray-500 font-medium">
              Sort by: <span className="text-gray-900 font-bold flex items-center gap-1 cursor-pointer hover:text-[#3B28CC] transition-colors">Ending Soon <ChevronDown className="w-4 h-4" /></span>
            </div>
          </div>

          {/* Challenge Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { 
                title: 'Data Science Sprint', 
                company: 'TechCorp', 
                desc: 'Predictive analytics for sustainable energy consumption.',
                prize: '$2,000 Prize', 
                joined: '1.2k joined', 
                time: '48h remaining', 
                timeColor: 'text-[#3B28CC]',
                progress: 75,
                image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600&h=400'
              },
              { 
                title: 'UI/UX Design Jam', 
                company: 'DesignStudio', 
                desc: 'Reimagine the future of digital education interfaces.',
                prize: '$1,500 Prize', 
                joined: '800 joined', 
                time: '5d left', 
                timeColor: 'text-[#3B28CC]',
                progress: 30,
                image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600&h=400'
              },
              { 
                title: 'Frontend Architecture Challenge', 
                company: 'WebNova', 
                desc: 'Build a scalable, component-driven dashboard layout.',
                prize: '$1,200 Prize', 
                joined: '450 joined', 
                time: '3d left', 
                timeColor: 'text-[#3B28CC]',
                progress: 45,
                image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600&h=400'
              },
              { 
                title: 'Smart Contract Security', 
                company: 'CryptoSecure', 
                desc: 'Identify and patch vulnerabilities in a decentralized exchange protocol.',
                prize: '$3,500 Prize', 
                joined: '620 joined', 
                time: '12h remaining', 
                timeColor: 'text-[#3B28CC]',
                progress: 90,
                image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=600&h=400'
              }
            ].map((c, idx) => (
              <div key={idx} className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-all flex flex-col h-full">
                <div className="h-48 relative overflow-hidden bg-gray-100">
                  <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" crossOrigin="anonymous" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 bg-white shadow-sm rounded-full text-[11px] font-bold flex items-center gap-1.5 text-gray-700">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]" /> {c.company}
                    </span>
                  </div>
                  {/* Subtle gradient overlay for better text readability if needed */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-7 space-y-6 flex-1 flex flex-col">
                  <div className="space-y-2.5">
                    <h4 className="text-[20px] font-bold text-gray-900">{c.title}</h4>
                    <p className="text-[13px] text-gray-500 leading-relaxed font-medium">{c.desc}</p>
                  </div>
                  
                  <div className="mt-auto space-y-6">
                    <div className="flex items-center justify-between text-[13px] font-bold">
                      <span className="text-emerald-600 flex items-center gap-1.5"><Banknote className="w-4 h-4" /> {c.prize}</span>
                      <span className="text-gray-500 flex items-center gap-1.5"><Users className="w-4 h-4" /> {c.joined}</span>
                    </div>
                    <div className="space-y-2.5">
                      <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
                        <span className={c.timeColor}>{c.time}</span>
                        <span className="text-gray-400">{c.progress}% Complete</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#3B28CC] rounded-full transition-all duration-1000 ease-out delay-150" style={{ width: `${c.progress}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full xl:w-[340px] shrink-0 space-y-6">
          {/* Winner Spotlight */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 px-1 py-1">
              <Trophy className="w-5 h-5 text-amber-500 fill-amber-500" />
              <h3 className="text-[15px] font-bold text-gray-900">Winner Spotlight</h3>
            </div>
            <div className="bg-[#f5f4fa] rounded-3xl p-6 text-center space-y-5 border border-indigo-50/50">
              <div className="relative inline-block mt-2">
                <div className="w-[84px] h-[84px] rounded-full overflow-hidden border-4 border-white shadow-sm">
                  <img src="https://picsum.photos/seed/winner123/200/200" alt="Winner" className="w-full h-full object-cover" crossOrigin="anonymous" />
                </div>
                <div className="absolute bottom-0 right-0 bg-amber-400 p-1 rounded-full border-2 border-white shadow-sm">
                  <Star className="w-3 h-3 text-white fill-white" />
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="text-[17px] font-bold text-gray-900">Mark Mukerburg</h4>
                <p className="text-[12px] text-gray-500 font-medium">Winner: Python Data Sprint #42</p>
              </div>
              <button className="w-full h-11 bg-indigo-100/70 hover:bg-indigo-200/70 text-[#3B28CC] text-[13px] font-bold rounded-2xl flex items-center justify-center gap-2 transition-all mt-2">
                View Project <ExternalLink className="w-4 h-4 ml-0.5" />
              </button>
            </div>
          </div>

          {/* Top Players */}
          <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-bold text-gray-900">Top Players</h3>
              <button className="text-[11px] font-bold text-[#3B28CC] hover:underline uppercase tracking-widest">View All</button>
            </div>
            <div className="space-y-5 pt-1">
              {[
                { name: 'Alex Chen', wins: '12 WINS', xp: '5,200 XP', rank: '01' },
                { name: 'Mark Z.', wins: '9 WINS', xp: '4,850 XP', rank: '02' },
                { name: 'Sarah L.', wins: '7 WINS', xp: '4,120 XP', rank: '03' }
              ].map((p, idx) => (
                <div key={idx} className="flex items-center gap-3.5 group">
                  <span className="text-[13px] font-bold text-gray-400 w-5 text-center">{p.rank}</span>
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gray-100 bg-gray-50">
                    <img src={`https://picsum.photos/seed/${p.name.replace(/\s+/g,'')}/100/100`} alt={p.name} className="w-full h-full object-cover" crossOrigin="anonymous" />
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <h5 className="text-[13px] font-bold text-gray-900 group-hover:text-[#3B28CC] transition-colors">{p.name}</h5>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{p.wins}</p>
                  </div>
                  <div className="text-[13px] font-black text-[#3B28CC] px-2">{p.xp}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Host Challenge CTA removed per your request */}
        </div>
      </div>
    </div>
  );
};

export default Challenges;
