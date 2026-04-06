import React from 'react';
import { motion } from 'motion/react';
import { Star, Eye, Map as MapIcon, BarChart, Users, Gamepad2, Shield, ChevronRight } from 'lucide-react';
import { LINEUPS, GROUPS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export default function UserProfile() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 bg-[#0c0e11] min-h-screen">
      <header className="relative mb-12 overflow-hidden rounded-xl bg-[#171a1d] p-8 border-l-4 border-[#ffb155]">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Shield className="w-32 h-32 text-[#ffb155]" />
        </div>
        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 relative z-10">
          <div className="relative">
            <div className="w-32 h-32 rounded-lg bg-[#1d2024] border border-white/10 overflow-hidden p-1">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLlgeGXDR5Q_bnFk5G4SWHhbfMyIO6m9GsKV2DobSgZ3NRouvjtsBOUleBQBhPewDtRzj53kTzbeazRv0iiv8t0NJeY6qrAD7V9f1lKYNFausGfV86BBkPXCCV7Tfj0QX1E6OgblrXjZEnCCHxBI4rUhQm6HHNGOKPPa4yWr5ZVyTxqjKq2T01Omk8F0v35ZUdwcZGyliNyvOQxqDb69zjldAoM-Axs_Ppel3M0vF9iBe-097mBuaca7a5FoEcFiVYFCcSOpowCYOO"
                alt="Аватар"
                className="w-full h-full object-cover rounded"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-[#ffb155] text-[#593400] px-2 py-1 text-[10px] font-black tracking-tighter rounded border-2 border-[#0c0e11] uppercase">
              РАНГ: GLOBAL
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-3 mb-2">
              <h1 className="text-4xl font-headline font-bold tracking-tighter uppercase text-white">GlobalElite_99</h1>
              <span className="px-3 py-1 bg-[#ffd96f]/10 text-[#ffd96f] text-[10px] font-bold tracking-widest rounded-full border border-[#ffd96f]/20 uppercase">ОСН. 2024</span>
            </div>
            <p className="text-[#dbe3f0]/60 text-sm font-body max-w-xl">Тактический лидер сектора Alpha. Специалист по схемам исполнения на Mirage и Inferno. Результативность: Топ 1% мирового рейтинга.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
            <div className="bg-[#1d2024] p-4 rounded-lg flex flex-col items-center">
              <span className="text-2xl font-headline font-bold text-[#ffb155]">42</span>
              <span className="text-[10px] font-body tracking-widest uppercase opacity-50">СОХРАНЕННЫХ_РАСКИДОК</span>
            </div>
            <div className="bg-[#1d2024] p-4 rounded-lg flex flex-col items-center">
              <span className="text-2xl font-headline font-bold text-[#ffb155]">12</span>
              <span className="text-[10px] font-body tracking-widest uppercase opacity-50">АКТИВНЫХ_ГРУПП</span>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-12">
          <section>
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-xl font-headline font-bold tracking-tight uppercase text-white">Мои сохраненные раскидки</h2>
                <div className="h-1 w-12 bg-[#ffb155] mt-1"></div>
              </div>
              <button className="text-[10px] font-body tracking-widest text-[#ffb155] hover:underline uppercase">Посмотреть все ресурсы</button>
            </div>
            <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar">
              {LINEUPS.map((lineup) => (
                <div key={lineup.id} className="min-w-[280px] bg-[#171a1d] rounded-lg overflow-hidden group hover:bg-[#1d2024] transition-all">
                  <div className="h-32 relative overflow-hidden">
                    <img src={lineup.image} alt={lineup.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold uppercase">{lineup.map}</div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-headline font-bold text-sm uppercase mb-1 text-white">{lineup.name}</h3>
                    <p className="text-xs text-[#dbe3f0]/50 mb-4 font-body uppercase">{lineup.throwType} • {lineup.tickrate}</p>
                    <div className="flex justify-between items-center">
                      <Star className="w-4 h-4 text-[#ffb155] fill-[#ffb155]" />
                      <button className="text-xs font-bold text-white hover:text-[#ffb155] flex items-center gap-1 transition-colors">
                        <Eye className="w-4 h-4" /> ОБЗОР
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-xl font-headline font-bold tracking-tight uppercase text-white">Последние стратегии</h2>
                <div className="h-1 w-12 bg-[#ffb155] mt-1"></div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-[#171a1d] p-5 rounded-lg border-l-2 border-[#ffb155] flex gap-6 items-center">
                <div className="flex-shrink-0 w-12 h-12 bg-[#1d2024] rounded flex items-center justify-center">
                  <MapIcon className="w-6 h-6 text-[#ffb155]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold tracking-widest text-[#ffb155] uppercase">TEAM VORTEX</span>
                    <span className="text-[10px] text-[#dbe3f0]/40 uppercase">• 2 ЧАСА НАЗАД</span>
                  </div>
                  <h4 className="font-headline font-bold uppercase text-sm text-white">Ancient A-Site Split Execution</h4>
                  <p className="text-xs text-[#dbe3f0]/60">Стратегия пистолетного раунда: 3 храм / 2 мейн.</p>
                </div>
                <button className="px-4 py-2 bg-[#1d2024] hover:bg-[#23262a] text-[10px] font-black tracking-widest uppercase rounded text-white transition-colors">ОБЗОР</button>
              </div>
              <div className="bg-[#171a1d] p-5 rounded-lg border-l-2 border-white/10 flex gap-6 items-center opacity-80">
                <div className="flex-shrink-0 w-12 h-12 bg-[#1d2024] rounded flex items-center justify-center">
                  <BarChart className="w-6 h-6 text-[#dbe3f0]/60" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold tracking-widest text-[#dbe3f0]/60 uppercase">CASUAL FRAGGERS</span>
                    <span className="text-[10px] text-[#dbe3f0]/40 uppercase">• 5 ЧАСОВ НАЗАД</span>
                  </div>
                  <h4 className="font-headline font-bold uppercase text-sm text-white">Mid Control Flowchart</h4>
                  <p className="text-xs text-[#dbe3f0]/60">Стандартные ответы на раннюю агрессию.</p>
                </div>
                <button className="px-4 py-2 bg-[#1d2024] hover:bg-[#23262a] text-[10px] font-black tracking-widest uppercase rounded text-white transition-colors">ОБЗОР</button>
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <section className="bg-[#171a1d] rounded-xl p-6 h-fit border border-white/5">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-lg font-headline font-bold tracking-tight uppercase text-white">Мои группы</h2>
              <span className="bg-[#1d2024] text-[10px] font-bold px-2 py-1 rounded text-[#dbe3f0]/60">ВСЕГО 12</span>
            </div>
            <div className="space-y-6 mb-8">
              {GROUPS.map((group) => (
                <div key={group.id} className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center group-hover:bg-[#ffb155] transition-colors">
                    {group.icon === 'groups' && <Users className="w-5 h-5 text-[#ffb155] group-hover:text-[#593400]" />}
                    {group.icon === 'sports_esports' && <Gamepad2 className="w-5 h-5 text-[#dbe3f0]/60 group-hover:text-[#593400]" />}
                    {group.icon === 'shield' && <Shield className="w-5 h-5 text-[#dbe3f0]/60 group-hover:text-[#593400]" />}
                  </div>
                  <div className="flex-1">
                    <h5 className="text-sm font-bold uppercase font-headline text-white">{group.name}</h5>
                    <p className="text-[10px] tracking-widest text-[#dbe3f0]/40 uppercase">{group.members} УЧАСТНИКОВ • {group.status}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#dbe3f0]/20 group-hover:text-[#ffb155] transition-all" />
                </div>
              ))}
            </div>
            <button className="w-full py-4 bg-[#ffb155] text-[#593400] font-black tracking-[0.2em] text-xs uppercase rounded-lg shadow-[0_0_20px_rgba(255,177,85,0.2)] hover:shadow-[0_0_30px_rgba(255,177,85,0.4)] transition-all">
              СОЗДАТЬ НОВУЮ ГРУППУ
            </button>
            <div className="mt-8 pt-8 border-t border-white/5">
              <h6 className="text-[10px] font-black tracking-widest uppercase text-[#dbe3f0]/40 mb-4">ТАКТИЧЕСКИЕ УВЕДОМЛЕНИЯ</h6>
              <div className="bg-black/20 p-3 rounded border-l-2 border-[#ffd96f]">
                <p className="text-[10px] text-white leading-relaxed uppercase">ОБНОВЛЕНИЕ_СЕРВЕРА: Применена новая физика гранат для дымов в окно на Mirage. Обновите свои раскидки.</p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
