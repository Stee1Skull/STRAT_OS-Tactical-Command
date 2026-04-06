import React from 'react';
import { motion } from 'motion/react';
import { Users, UserPlus, Shield, Target, Bolt, Settings, Play, History, FlaskConical, Medal, Plus } from 'lucide-react';
import { TEAM_MEMBERS, STRATEGIES } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export default function TeamDashboard() {
  return (
    <div className="min-h-screen bg-[#0c0e11] pb-20">
      <header className="relative w-full h-[400px] overflow-hidden flex items-end">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-xrxjZOCbgKVnHSyGqiCGvXnxdjC5FFrx0l84dqDhOc5jw_qkGs4IMWt869Em8BM8v5QudD5jXkIzN3zCcBc92S71Ud83GJzz5Eww2F6Dl6hQ6lHYZaBQ9M11fVBBI-0bhLv1-ZNNALfAdsRMEgFNgtHE4KUzNAMG2i6sjPQylPAWspWxRUO5-2EwZE4oGlfZHk02KXwg_NG5MYIK8AcAo6726e6xpNmLvsMcvAzWOtH_kxpXbNM1DfyHTWPTpFdOBQCzfD7p_Sbl"
            alt="Team Background"
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e11] via-[#0c0e11]/60 to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-32 h-32 bg-[#1d2024] border-2 border-[#ffb155] flex items-center justify-center relative shadow-[0_0_30px_rgba(255,177,85,0.15)]">
                <Users className="w-16 h-16 text-[#ffb155]" />
                <div className="absolute -top-2 -right-2 bg-[#ffb155] text-[#593400] text-[10px] font-black px-2 py-0.5 tracking-tighter">УР 14</div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="bg-[#ffb155]/10 text-[#ffb155] text-[10px] font-black px-2 py-0.5 border border-[#ffb155]/20">ПРЕМЬЕР_ДИВИЗИОН</span>
                  <span className="text-[#dbe3f0]/50 font-body text-[10px] tracking-widest uppercase">ОСН. 2024.08.12</span>
                </div>
                <h1 className="text-6xl font-headline font-extrabold tracking-tighter text-white">TEAM_VORTEX</h1>
                <p className="text-[#dbe3f0]/70 font-body max-w-md mt-2 text-sm">Стратегическая точность. Тактическое доминирование. Работаем в 4-м квадранте соревнований.</p>
              </div>
            </div>
            <button className="bg-[#23262a] hover:bg-[#292c31] border-l-2 border-[#ffb155] text-white px-6 py-3 font-headline font-bold text-sm tracking-widest transition-all flex items-center gap-2 group uppercase">
              <Settings className="w-5 h-5 text-[#ffb155] group-hover:scale-110 transition-transform" />
              УПРАВЛЕНИЕ СОСТАВОМ
            </button>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Roster */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h2 className="font-headline font-bold text-xl tracking-tight flex items-center gap-2 uppercase">
                <span className="w-1 h-6 bg-[#ffb155]"></span> АКТИВНЫЙ_СОСТАВ
              </h2>
              <button className="text-[#ffb155] hover:text-[#ec9100] text-[10px] font-black tracking-widest border border-[#ffb155]/30 px-3 py-1 flex items-center gap-2 transition-all uppercase">
                <UserPlus className="w-3 h-3" /> ПРИГЛАСИТЬ УЧАСТНИКА
              </button>
            </div>
            <div className="space-y-3">
              {TEAM_MEMBERS.map((member) => (
                <div key={member.id} className="bg-[#171a1d] p-4 flex items-center justify-between group hover:bg-[#1d2024] transition-all">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img src={member.avatar} alt={member.name} className="w-12 h-12 grayscale group-hover:grayscale-0 transition-all rounded" referrerPolicy="no-referrer" />
                      {member.status === 'online' && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#171a1d] rounded-full"></div>}
                    </div>
                    <div>
                      <h3 className="font-headline font-bold text-white">{member.name}</h3>
                      <p className="text-[10px] text-[#ffb155] font-black tracking-widest uppercase">{member.role}</p>
                    </div>
                  </div>
                  {member.verified && <Shield className="w-4 h-4 text-[#ffb155]/20 group-hover:text-[#ffb155] transition-colors" />}
                </div>
              ))}
            </div>
          </div>

          {/* Repository */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center border-b border-white/5 pb-4 gap-4">
              <h2 className="font-headline font-bold text-xl tracking-tight flex items-center gap-2 uppercase">
                <span className="w-1 h-6 bg-[#ffb155]"></span> РЕПОЗИТОРИЙ_СТРАТЕГИЙ
              </h2>
              <button className="bg-[#ffb155] text-[#593400] hover:bg-[#ec9100] px-5 py-2 font-headline font-black text-[11px] tracking-widest transition-all flex items-center gap-2 uppercase">
                <Plus className="w-4 h-4" /> СОЗДАТЬ НОВЫЙ ПЛАН РАУНДА
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {STRATEGIES.map((strat, i) => (
                <div key={strat.id} className={cn(
                  "group relative overflow-hidden bg-[#1d2024] flex flex-col justify-end p-6 border-t border-white/5 hover:bg-[#23262a] transition-all",
                  i === 0 && "md:col-span-2 h-64 border-r-4 border-[#ffb155]"
                )}>
                  <img src={strat.image} alt={strat.name} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1d2024] via-[#1d2024]/40 to-transparent"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 bg-[#ffb155]/20 text-[#ffb155] text-[9px] font-black tracking-widest uppercase">КАРТА: {strat.map}</span>
                      <span className="px-2 py-0.5 bg-white/5 text-[#dbe3f0]/60 text-[9px] font-black tracking-widest uppercase">{strat.status}</span>
                    </div>
                    <h3 className={cn("font-headline font-extrabold tracking-tight text-white mb-2 uppercase", i === 0 ? "text-3xl" : "text-xl")}>
                      {strat.name}
                    </h3>
                    <p className="text-xs text-[#dbe3f0]/50 line-clamp-2">{strat.description}</p>
                    <div className="flex justify-between items-center mt-6">
                      <span className="text-[9px] text-[#dbe3f0]/30 font-black uppercase">{strat.version}</span>
                      <button className="w-10 h-10 bg-[#23262a] flex items-center justify-center hover:bg-[#ffb155] hover:text-[#593400] transition-all rounded">
                        <Play className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
