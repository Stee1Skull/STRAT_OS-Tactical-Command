import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { Cloud, Zap, Flame, Bomb, Star, PlusCircle, Bookmark, Map as MapIcon, Settings, Search } from 'lucide-react';
import { LINEUPS, MAPS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export default function LineupFeed() {
  const { mapId } = useParams<{ mapId: string }>();
  const [activeCategory, setActiveCategory] = useState<'smoke' | 'flash' | 'molotov' | 'grenade'>('smoke');
  const [searchQuery, setSearchQuery] = useState('');

  const currentMap = useMemo(() => {
    if (!mapId) return MAPS[0];
    return MAPS.find(m => m.id.toLowerCase() === mapId.toLowerCase()) || MAPS[0];
  }, [mapId]);

  const categories = [
    { id: 'smoke', name: 'ДЫМЫ', icon: Cloud },
    { id: 'flash', name: 'ФЛЕШКИ', icon: Zap },
    { id: 'molotov', name: 'МОЛОТОВЫ', icon: Flame },
    { id: 'grenade', name: 'ГРАНАТЫ', icon: Bomb },
  ] as const;

  const filteredLineups = useMemo(() => {
    return LINEUPS.filter(lineup => {
      const matchesMap = lineup.map.toLowerCase() === currentMap.name.toLowerCase();
      const matchesCategory = lineup.type === activeCategory;
      const matchesSearch = lineup.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            lineup.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesMap && matchesCategory && matchesSearch;
    });
  }, [currentMap, activeCategory, searchQuery]);

  return (
    <div className="flex bg-[#0c0e11] min-h-screen">
      {/* SideNavBar */}
      <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 flex flex-col z-40 bg-[#171a1d] border-r border-white/5">
        <div className="p-6 border-b border-white/5">
          <div className="text-[10px] tracking-widest text-[#ffb155] font-bold uppercase mb-1">СЕКТОР: АКТИВНАЯ_СЛУЖБА</div>
          <div className="text-xl font-headline font-extrabold text-white uppercase">{currentMap.name}</div>
        </div>
        <nav className="flex-1 py-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "flex items-center gap-3 p-4 font-body text-sm font-bold uppercase tracking-widest cursor-pointer transition-all",
                activeCategory === cat.id ? "bg-[#1d2024] text-[#ffb155] border-r-4 border-[#ffb155]" : "text-[#dbe3f0]/70 hover:opacity-100 hover:bg-[#1d2024]"
              )}
            >
              <cat.icon className={cn("w-5 h-5", activeCategory === cat.id && "fill-[#ffb155]")} />
              <span>{cat.name}</span>
            </div>
          ))}
        </nav>
        
        <div className="p-6 border-t border-white/5">
          <div className="text-[10px] tracking-widest text-[#dbe3f0]/40 font-bold uppercase mb-4">СМЕНИТЬ_КАРТУ</div>
          <div className="grid grid-cols-4 gap-2">
            {MAPS.map(m => (
              <Link 
                key={m.id} 
                to={`/maps/${m.id}`}
                className={cn(
                  "aspect-square rounded border flex items-center justify-center transition-all overflow-hidden",
                  currentMap.id === m.id ? "border-[#ffb155]" : "border-white/10 opacity-40 hover:opacity-100"
                )}
              >
                <img src={m.image} alt={m.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-auto border-t border-white/5">
          <div className="flex items-center gap-3 text-[#dbe3f0]/70 p-4 hover:bg-[#1d2024] transition-all font-body text-sm font-bold uppercase tracking-widest cursor-pointer">
            <Settings className="w-5 h-5" />
            <span>НАСТРОЙКИ</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-8">
        <section className="mb-12 relative">
          <div className="absolute top-0 right-0 flex flex-col items-end gap-4">
            <div className="text-[#dbe3f0]/20 text-[10px] font-mono text-right uppercase tracking-widest">
              КООРДИНАТЫ: {currentMap.id === 'mirage' ? '24.908 / 11.203' : '18.442 / 45.109'}<br />
              СИГНАЛ: СТАБИЛЬНЫЙ // ЗАШИФРОВАНО
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#dbe3f0]/30" />
              <input 
                type="text" 
                placeholder="ПОИСК_СНАРЯЖЕНИЯ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#171a1d] border border-white/10 rounded-lg py-2 pl-10 pr-4 text-xs text-white focus:ring-1 focus:ring-[#ffb155] outline-none w-64"
              />
            </div>
          </div>
          <h1 className="text-6xl font-headline font-extrabold tracking-tighter text-white mb-2 uppercase">ТАКТИЧЕСКИЙ_ОТЧЕТ</h1>
          <div className="flex items-center gap-4">
            <span className="bg-[#ffd96f] text-[#564300] px-2 py-0.5 text-[10px] font-bold uppercase rounded-sm">ПРЯМОЙ ЭФИР</span>
            <span className="text-[#dbe3f0]/50 text-xs tracking-widest uppercase">
              ФИЛЬТР: {filteredLineups.length} ДОСТУПНЫХ {activeCategory === 'smoke' ? 'ДЫМОВ' : activeCategory === 'flash' ? 'ФЛЕШЕК' : activeCategory === 'molotov' ? 'МОЛОТОВЫХ' : 'ГРАНАТ'}
            </span>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredLineups.length > 0 ? (
            filteredLineups.map((lineup, i) => (
              <Link key={lineup.id} to={`/lineup/${lineup.id}`} className="bg-[#1d2024] rounded-lg border border-white/5 overflow-hidden flex flex-col group">
                <div className="aspect-square w-full relative">
                  <img src={lineup.image} alt={lineup.name} className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" referrerPolicy="no-referrer" />
                  <div className="absolute top-2 right-2 bg-[#23262a]/80 backdrop-blur-md px-2 py-1 text-[10px] font-bold text-[#ffb155] uppercase">
                    #{currentMap.id.substring(0, 3).toUpperCase()}-{lineup.type.substring(0, 1).toUpperCase()}0{i+1}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="text-lg font-headline font-bold text-white mb-4 uppercase">{lineup.name}</h4>
                  <div className="mt-auto flex justify-between items-center">
                    <div className="flex items-center gap-1 text-[#ffb155]">
                      {[...Array(5)].map((_, starIdx) => (
                        <Star 
                          key={starIdx} 
                          className={cn("w-3 h-3", starIdx < Math.floor(lineup.rating) ? "fill-[#ffb155]" : "text-[#ffb155]/20")} 
                        />
                      ))}
                    </div>
                    <div className="p-2 text-[#dbe3f0]/60 hover:text-[#ffb155] transition-colors">
                      <PlusCircle className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="lg:col-span-3 py-20 flex flex-col items-center justify-center text-center border-2 border-dashed border-white/5 rounded-xl">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-[#dbe3f0]/20" />
              </div>
              <h3 className="text-xl font-headline font-bold text-white uppercase mb-2">ДАННЫЕ_НЕ_НАЙДЕНЫ</h3>
              <p className="text-[#dbe3f0]/40 text-sm uppercase tracking-widest">Нет раскидок {activeCategory} для этого сектора.</p>
            </div>
          )}

          {/* Interactive Map Promo */}
          <div className="bg-[#171a1d] border border-white/5 p-6 flex flex-col justify-center items-center text-center rounded-lg lg:col-span-1">
            <MapIcon className="w-10 h-10 text-[#ffb155]/30 mb-4" />
            <p className="text-xs text-[#dbe3f0]/60 font-mono uppercase tracking-[0.2em]">Полная интерактивная карта</p>
            <p className="text-xs text-[#dbe3f0]/40 mt-2 uppercase">УРОВЕНЬ_ДОСТУПА: ALPHA</p>
            <button className="mt-6 text-[#ffb155] text-xs font-bold border-b border-[#ffb155]/40 pb-1 hover:border-[#ffb155] transition-all uppercase">ЗАПУСТИТЬ_HUD</button>
          </div>
        </div>
      </main>
    </div>
  );
}
