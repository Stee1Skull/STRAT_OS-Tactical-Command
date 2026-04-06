import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Cloud, 
  Zap, 
  Flame, 
  Bomb, 
  Plus, 
  ZoomIn, 
  ZoomOut, 
  Undo, 
  Redo, 
  ShoppingCart, 
  PiggyBank, 
  Bolt,
  PlusSquare,
  Settings
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function StrategyBuilder() {
  const [activeRoundType, setActiveRoundType] = useState('full');

  const roundTypes = [
    { id: 'full', name: 'ПОЛНЫЙ ЗАКУП', icon: ShoppingCart },
    { id: 'eco', name: 'ЭКО', icon: PiggyBank },
    { id: 'force', name: 'ФОРС', icon: Bolt },
  ];

  const assets = [
    { name: 'ДЫМ', icon: Cloud },
    { name: 'ФЛЕШ', icon: Zap },
    { name: 'МОЛИ', icon: Flame },
  ];

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-4.5rem)] overflow-hidden bg-[#0c0e11]">
      <aside className="w-full md:w-64 bg-[#171a1d] flex flex-col z-40 border-r border-white/5">
        <div className="p-6 border-b border-white/5">
          <p className="font-headline text-xs font-bold text-[#ffb155] tracking-widest mb-4 uppercase">ФИЛЬТР_КАРТЫ</p>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] text-[#dbe3f0]/60 font-bold uppercase mb-2">АКТИВНАЯ_КАРТА</label>
              <div className="relative group cursor-pointer overflow-hidden rounded border border-white/10">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuS1HweGJ4iSq49mknl37Y-ppvKoIuBACcbe4BMl104W1K45ZtxweWv04t34OqugmHWsdgj57ngFfp6LQV0t0GLOnzkAuOnE96gpEL_DK2Js9jrGXdwesXksGqU5vu_bAxhJxFChMwWZ3BdujHLoAzGVnG458OfJMaJhVEn7ZVk36oxbLR9QZqE9P4vR5ytLthJIwlClDVmtFixBOZkXV8ewIBG93GwDUdjWulZNZqmkds18Dn0PbxEGrrwbV3sBDTo7mAsFoYiEY_"
                  alt="Mirage"
                  className="w-full h-24 object-cover brightness-50 group-hover:brightness-75 transition-all"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-headline font-bold text-white text-lg tracking-tighter">MIRAGE</span>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-[#dbe3f0]/60 font-bold uppercase mb-2">ТИП_РАУНДА</label>
              <div className="grid grid-cols-1 gap-2">
                {roundTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setActiveRoundType(type.id)}
                    className={cn(
                      "flex items-center justify-between px-3 py-2 text-xs font-bold uppercase transition-all",
                      activeRoundType === type.id 
                        ? "bg-[#1d2024] border-l-2 border-[#ffb155] text-[#ffb155]" 
                        : "bg-white/5 text-[#dbe3f0]/40 hover:bg-white/10"
                    )}
                  >
                    {type.name} <type.icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="p-6 flex-1">
          <p className="font-headline text-xs font-bold text-[#ffb155] tracking-widest mb-4 uppercase">РЕСУРСЫ</p>
          <div className="space-y-6">
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="aspect-square bg-[#ffb155] flex items-center justify-center rounded-full text-[#593400] font-bold text-xs cursor-move hover:scale-110 transition-transform">
                  {n}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3">
              {assets.map((asset) => (
                <div key={asset.name} className="flex flex-col items-center gap-1 cursor-move group">
                  <div className="w-10 h-10 rounded bg-[#23262a] border border-white/10 flex items-center justify-center group-hover:border-[#ffb155]/50 transition-colors">
                    <asset.icon className="w-5 h-5 text-[#dbe3f0]/60 group-hover:text-[#ffb155]" />
                  </div>
                  <span className="text-[9px] font-bold text-[#dbe3f0]/40 uppercase">{asset.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-auto p-4 border-t border-white/5">
          <button className="w-full py-3 bg-[#23262a] hover:bg-[#292c31] text-[#ffb155] text-[10px] font-black tracking-widest uppercase transition-all flex items-center justify-center gap-2">
            <PlusSquare className="w-4 h-4" /> НОВАЯ СТРАТЕГИЯ
          </button>
        </div>
      </aside>
      <section className="flex-1 bg-black relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 pointer-events-none opacity-5" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
        <div className="relative w-full h-full p-8 max-w-5xl mx-auto flex items-center justify-center">
          <div className="relative w-full aspect-video rounded shadow-2xl border border-[#ffb155]/10 overflow-hidden bg-[#1d2024]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYrKefUEdxKl5k9llsl9Jz3i2M6HX8rkzx3n68DZtGUmSobZRqZg8sutVJztGnWHmIxiEEc11J1dzJv23KpYhBp70AvSM0DruCFPOgg7AQLFn5x4mGkK0OnEDXw_-Gkh-VUbAT9EfOjeamlY25Xkf6ajeMi6-jc8wHLggfc1WgN9ddztrSOwpD8qZrD8hg0nawEJfrfcTSH1xyjTCpHS8h9X8lu0V45BgSZ3qquKiUL-uD1VUTfYA_7j8DVlPzHUxUy6m8yanSN54h"
              alt="Tactical Layout"
              className="w-full h-full object-cover opacity-40 grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 font-headline text-[10px] text-[#ffb155]/50 tracking-widest uppercase">СЕКТОР_A // ШИР: 42.12 // ДОЛГ: -71.01</div>
            <div className="absolute bottom-4 right-4 font-headline text-[10px] text-[#ffb155]/50 tracking-widest uppercase">STRAT_OS // v4.2.0_СТАБИЛЬНАЯ</div>
            <div className="absolute top-[30%] left-[45%] w-8 h-8 rounded-full bg-[#ffb155] flex items-center justify-center shadow-[0_0_15px_rgba(255,177,85,0.4)]">
              <span className="text-[#593400] font-bold text-xs">1</span>
            </div>
            <div className="absolute top-[25%] left-[60%] w-10 h-10 flex items-center justify-center">
              <Cloud className="text-[#ffb155] w-8 h-8 drop-shadow-lg fill-[#ffb155]" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#171a1d]/80 backdrop-blur-xl px-6 py-3 rounded-xl border border-white/10 flex items-center gap-6">
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-white/5 rounded transition-colors text-[#dbe3f0]"><ZoomIn className="w-5 h-5" /></button>
            <button className="p-2 hover:bg-white/5 rounded transition-colors text-[#dbe3f0]"><ZoomOut className="w-5 h-5" /></button>
          </div>
          <div className="h-6 w-px bg-white/10"></div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-white/5 rounded transition-colors text-[#dbe3f0]"><Undo className="w-5 h-5" /></button>
            <button className="p-2 hover:bg-white/5 rounded transition-colors text-[#dbe3f0]"><Redo className="w-5 h-5" /></button>
          </div>
          <div className="h-6 w-px bg-white/10"></div>
          <button className="px-4 py-1.5 bg-[#ffb155] text-[#593400] font-black text-[10px] tracking-widest rounded uppercase hover:bg-[#ec9100] transition-colors">
            Сохранить и отправить в группу
          </button>
        </div>
      </section>
      <aside className="w-full md:w-80 bg-[#1d2024] border-l border-white/5 flex flex-col">
        <div className="p-6 border-b border-white/5">
          <h2 className="font-headline text-lg font-bold text-white tracking-tighter uppercase mb-1">ТАЙМЛАЙН_РАУНДА</h2>
          <p className="text-[10px] text-[#dbe3f0]/40 font-bold tracking-widest uppercase">ПОСЛЕДОВАТЕЛЬНОСТЬ: 01:55</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {[
            { player: 'Игрок 1', time: '00:05', action: 'Дым на Ступеньки' },
            { player: 'Игрок 2', time: '00:08', action: 'Флеш в Джангл' },
          ].map((item, i) => (
            <div key={i} className="relative pl-6 pb-6 border-l-2 border-white/10">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#ffb155] border-4 border-[#1d2024]"></div>
              <div className="bg-[#171a1d] p-3 rounded border border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black text-[#ffb155] uppercase">{item.player}</span>
                  <span className="text-[9px] text-[#dbe3f0]/30 uppercase">{item.time}</span>
                </div>
                <input type="text" value={item.action} readOnly className="w-full bg-[#23262a] border-none text-xs text-white focus:ring-0 p-2 rounded" />
              </div>
            </div>
          ))}
          <button className="w-full border-2 border-dashed border-white/5 py-4 text-[#dbe3f0]/20 hover:text-[#dbe3f0]/40 hover:border-white/10 transition-all flex items-center justify-center">
            <Plus className="w-4 h-4 mr-2" />
            <span className="text-[10px] font-bold uppercase tracking-widest">ДОБАВИТЬ_ФАЗУ</span>
          </button>
        </div>
        <div className="p-6 bg-black/40">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between text-[10px] font-bold text-[#dbe3f0]/60 tracking-widest uppercase">
              <span>ОБЩАЯ_СТОИМОСТЬ</span>
              <span className="text-[#ffb155]">$2,400</span>
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="w-[65%] h-full bg-[#ffb155]"></div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
