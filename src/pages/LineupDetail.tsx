import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Star, 
  Eye, 
  Clock, 
  Target, 
  Share2, 
  Bookmark, 
  Play,
  Cloud,
  Zap,
  Flame,
  Bomb
} from 'lucide-react';
import { LINEUPS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export default function LineupDetail() {
  const { id } = useParams<{ id: string }>();
  const lineup = LINEUPS.find(l => l.id === id);

  if (!lineup) {
    return (
      <div className="min-h-screen bg-[#0c0e11] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-bold text-white mb-4 uppercase">РАСКИДКА_НЕ_НАЙДЕНА</h1>
          <Link to="/maps" className="text-[#ffb155] hover:underline uppercase tracking-widest text-sm font-bold">Вернуться в базу</Link>
        </div>
      </div>
    );
  }

  const Icon = {
    smoke: Cloud,
    flash: Zap,
    molotov: Flame,
    grenade: Bomb
  }[lineup.type];

  return (
    <div className="min-h-screen bg-[#0c0e11] pb-20">
      {/* Header */}
      <div className="relative h-[50vh] overflow-hidden">
        <img 
          src={lineup.image} 
          alt={lineup.name} 
          className="w-full h-full object-cover opacity-40 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e11] via-transparent to-transparent"></div>
        
        <div className="absolute top-8 left-8 z-10">
          <Link to="/maps" className="flex items-center gap-2 text-[#dbe3f0]/60 hover:text-[#ffb155] transition-colors uppercase font-bold text-xs tracking-widest">
            <ArrowLeft className="w-4 h-4" /> НАЗАД_В_БАЗУ
          </Link>
        </div>

        <div className="absolute bottom-12 left-12 z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#ffb155] text-[#593400] p-2 rounded">
              <Icon className="w-6 h-6" />
            </div>
            <span className="bg-white/5 backdrop-blur-md border border-white/10 px-3 py-1 text-[10px] font-black text-[#ffb155] tracking-widest uppercase">
              {lineup.map} // {lineup.type}
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-headline font-black text-white uppercase tracking-tighter leading-none">
            {lineup.name}
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-[#171a1d] border border-white/5 p-8 rounded-xl">
              <div className="flex flex-wrap gap-8 mb-8 border-b border-white/5 pb-8">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#dbe3f0]/30 uppercase tracking-widest mb-1">СЛОЖНОСТЬ</span>
                  <span className={cn(
                    "text-sm font-bold uppercase",
                    lineup.difficulty === 'easy' ? "text-green-500" : 
                    lineup.difficulty === 'medium' ? "text-yellow-500" : "text-red-500"
                  )}>{lineup.difficulty === 'easy' ? 'ЛЕГКО' : lineup.difficulty === 'medium' ? 'СРЕДНЕ' : 'СЛОЖНО'}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#dbe3f0]/30 uppercase tracking-widest mb-1">ТИКРЕЙТ</span>
                  <span className="text-sm font-bold text-white uppercase">{lineup.tickrate || 'Н/Д'}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#dbe3f0]/30 uppercase tracking-widest mb-1">ТИП_БРОСКА</span>
                  <span className="text-sm font-bold text-white uppercase">{lineup.throwType || 'Н/Д'}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#dbe3f0]/30 uppercase tracking-widest mb-1">РЕЙТИНГ</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#ffb155] fill-[#ffb155]" />
                    <span className="text-sm font-bold text-white">{lineup.rating}</span>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#dbe3f0]/30 uppercase tracking-widest mb-1">ПРОСМОТРЫ</span>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4 text-[#dbe3f0]/60" />
                    <span className="text-sm font-bold text-white">{lineup.views}</span>
                  </div>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <h3 className="text-xl font-headline font-bold text-white uppercase mb-4">ОПИСАНИЕ</h3>
                <p className="text-[#dbe3f0]/70 leading-relaxed font-body">
                  {lineup.description}
                </p>
                
                <h3 className="text-xl font-headline font-bold text-white uppercase mt-8 mb-4">ИНСТРУКЦИЯ_ПО_ВЫПОЛНЕНИЮ</h3>
                <div className="space-y-4">
                  {[
                    "Встаньте в указанный угол, как показано на превью.",
                    "Совместите перекрестие с конкретным ориентиром на текстуре.",
                    `Выполните ${lineup.throwType || 'стандартный'} бросок, соблюдая тайминг.`,
                    "Дождитесь приземления снаряжения и подтвердите зону покрытия."
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-white/5 rounded border border-white/5">
                      <span className="text-[#ffb155] font-mono font-bold">0{i+1}</span>
                      <p className="text-sm text-[#dbe3f0]/80">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#171a1d] border border-white/5 p-8 rounded-xl">
              <h3 className="text-xl font-headline font-bold text-white uppercase mb-6">ВИЗУАЛЬНЫЙ_ОСМОТР</h3>
              <div className="aspect-video bg-black rounded overflow-hidden relative group cursor-pointer">
                <img 
                  src={lineup.image} 
                  alt="Preview" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-[#ffb155] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(255,177,85,0.4)] group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-[#593400] fill-[#593400]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#1d2024] p-6 rounded-xl border border-white/5">
              <button className="w-full py-4 bg-[#ffb155] text-[#593400] font-black text-xs tracking-[0.2em] uppercase rounded-lg mb-4 hover:bg-[#ec9100] transition-colors flex items-center justify-center gap-2">
                <Bookmark className="w-4 h-4" /> СОХРАНИТЬ_В_КОЛЛЕКЦИЮ
              </button>
              <button className="w-full py-4 bg-white/5 text-white font-black text-xs tracking-[0.2em] uppercase rounded-lg border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" /> ПОДЕЛИТЬСЯ_КООРДИНАТАМИ
              </button>
            </div>

            <div className="bg-[#171a1d] p-6 rounded-xl border border-white/5">
              <h4 className="text-[10px] font-black text-[#ffb155] tracking-[0.3em] uppercase mb-6">ПОХОЖЕЕ_СНАРЯЖЕНИЕ</h4>
              <div className="space-y-4">
                {LINEUPS.filter(l => l.id !== lineup.id && l.map === lineup.map).slice(0, 3).map(related => (
                  <Link key={related.id} to={`/lineup/${related.id}`} className="flex gap-4 group">
                    <div className="w-20 h-20 bg-[#1d2024] rounded overflow-hidden flex-shrink-0">
                      <img src={related.image} alt={related.name} className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <h5 className="text-xs font-bold text-white group-hover:text-[#ffb155] transition-colors uppercase line-clamp-1">{related.name}</h5>
                      <span className="text-[9px] text-[#dbe3f0]/40 uppercase mt-1">{related.type} // {related.difficulty}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
