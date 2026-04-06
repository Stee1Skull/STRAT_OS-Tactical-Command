import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, PlayCircle, Calculator, Cpu } from 'lucide-react';
import { MAPS, LINEUPS } from '@/src/constants';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0c0e11]">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwTRshwewznvjzrqbCJpDLpLHiOy-mNR9CoLqq-6rH_oK0CpB-gXbj46bUioohQuZrfLdrRBAMOttDqDumjYboxeS1Q0RBUzNGLxWM5fyzZzAxRkbjJNqs98s4rRXysMsmI4MIZMf7PToTcc23YMmj6ZLX3fUKep1qRnl9BR2Iy0EN0PR8vctB5No1Bv2b1Hj5ygzOnCUUT4vObcsyBwtuXhJAmNp5-zOeX8TW3Afe0QvuHCzhrODYfQMsj-u_Nvyga4iti-lwnQwI"
            alt="Тактическая карта"
            className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0e11] via-[#0c0e11]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e11] via-transparent to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border-l-4 border-[#ffb155] mb-6">
              <span className="text-[#dbe3f0] text-[10px] font-bold tracking-[0.2em] uppercase">СИСТЕМА_ГОТОВА // СЕКТОР: АКТИВНАЯ_СЛУЖБА</span>
            </div>
            <h1 className="text-7xl md:text-8xl font-black font-headline text-white leading-none tracking-tighter mb-6">
              ОВЛАДЕЙ <span className="text-[#ffb155] italic">ДЫМОМ</span>
            </h1>
            <p className="text-xl text-[#dbe3f0]/70 font-body max-w-xl mb-10 leading-relaxed">
              Выполняйте идеальные раскидки с высокоточной тактической визуализацией. Доминируйте на карте с самой точной библиотекой дымов и флешек от сообщества.
            </p>
            <div className="flex gap-4">
              <Link to="/maps" className="bg-[#ffb155] text-[#593400] px-8 py-4 font-headline font-bold uppercase tracking-widest text-sm hover:bg-[#ec9100] transition-all shadow-[0_0_20px_rgba(255,177,85,0.2)]">
                ИЗУЧИТЬ РАСКИДКИ
              </Link>
              <Link to="/builder" className="border border-white/10 text-white px-8 py-4 font-headline font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-all">
                СОЗДАТЬ СТРАТЕГИЮ
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 right-12 hidden lg:flex flex-col items-end font-mono text-[10px] tracking-widest text-[#dbe3f0]/40">
          <div>ЗАДЕРЖКА: 12MS</div>
          <div>СЕКТОР: DE_MIRAGE</div>
          <div className="text-[#ffb155]">ШИФРОВАНИЕ: AES-256</div>
        </div>
      </section>

      {/* Map Selection */}
      <section className="py-20 bg-black/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-[#ffb155] text-[12px] font-bold tracking-[0.3em] uppercase mb-2">ВЫБОР_КАРТЫ</h2>
              <div className="text-4xl font-headline font-bold text-white uppercase tracking-tight">ПУЛ АКТИВНОЙ СЛУЖБЫ</div>
            </div>
            <div className="text-[#dbe3f0]/50 font-body text-sm max-w-xs text-right">
              Выберите тактическую зону для фильтрации гранат, дымов и флешек.
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-px bg-white/5 border border-white/5 overflow-hidden rounded-lg">
            {MAPS.map((map) => (
              <Link
                key={map.id}
                to={`/maps/${map.id}`}
                className="group relative aspect-[3/4] bg-[#171a1d] hover:bg-[#1d2024] transition-colors overflow-hidden"
              >
                <img
                  src={map.image}
                  alt={map.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="text-[10px] text-[#ffb155] font-bold tracking-widest uppercase mb-1">{map.code}</div>
                  <div className="text-lg font-headline font-bold text-white uppercase group-hover:translate-x-1 transition-transform">{map.name}</div>
                </div>
                {map.active && <div className="absolute top-4 right-4 h-2 w-2 bg-[#ffb155] rounded-full"></div>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Lineups */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <h3 className="text-[#ffb155] text-[12px] font-bold tracking-[0.3em] uppercase mb-2">ТРЕНДЫ_ДАННЫХ</h3>
            <div className="flex justify-between items-center">
              <div className="text-4xl font-headline font-bold text-white uppercase tracking-tight">ПОПУЛЯРНЫЕ РАСКИДКИ</div>
              <button className="text-[#ffb155] text-sm font-bold tracking-widest flex items-center gap-2 hover:opacity-80 transition-opacity uppercase">
                ВСЯ БАЗА ДАННЫХ <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LINEUPS.map((lineup) => (
              <Link key={lineup.id} to={`/lineup/${lineup.id}`} className="group bg-[#171a1d] border border-white/5 rounded-lg overflow-hidden transition-all hover:bg-[#1d2024]">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={lineup.image}
                    alt={lineup.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-md text-[10px] font-bold text-[#ffb155] border border-[#ffb155]/20 uppercase">
                    {lineup.type === 'smoke' ? 'ДЫМ' : lineup.type === 'flash' ? 'ФЛЕШКА' : lineup.type === 'molotov' ? 'МОЛОТОВ' : 'ГРАНАТА'}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                    <PlayCircle className="w-12 h-12 text-[#ffb155]" />
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex gap-2 mb-2">
                    <span className="text-[9px] px-1.5 py-0.5 bg-white/5 text-[#dbe3f0]/60 border border-white/10">{lineup.map}</span>
                    <span className="text-[9px] px-1.5 py-0.5 bg-white/5 text-[#dbe3f0]/60 border border-white/10">{lineup.tickrate}</span>
                  </div>
                  <h4 className="font-headline font-bold text-white mb-2 group-hover:text-[#ffb155] transition-colors uppercase tracking-tight text-sm">
                    {lineup.name}
                  </h4>
                  <div className="flex justify-between items-center text-[10px] text-[#dbe3f0]/40 font-mono">
                    <span>РЕЙТИНГ: {lineup.rating}/5</span>
                    <span>{lineup.views} ПРОСМОТРОВ</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Academy & Builder Promo */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#171a1d]/70 backdrop-blur-xl p-8 rounded-xl border border-white/5 flex flex-col justify-between hover:shadow-[0_0_30px_rgba(255,177,85,0.05)] transition-all">
            <div>
              <div className="text-[#ffb155] text-[10px] font-bold tracking-[0.4em] uppercase mb-4">МОДУЛИ_АКАДЕМИИ</div>
              <h2 className="text-4xl font-headline font-bold text-white uppercase mb-6 leading-none tracking-tighter">ПРОДВИНУТЫЙ КАЛЬКУЛЯТОР ГРАНАТ</h2>
              <p className="text-[#dbe3f0]/60 max-w-lg mb-8">Рассчитывайте точные параболические траектории и время приземления для синхронных захватов сайтов. Наш движок использует официальные физические модели серверов.</p>
            </div>
            <div className="flex items-center gap-6">
              <button className="bg-[#ffb155] text-[#593400] px-6 py-3 font-bold uppercase text-xs tracking-widest rounded hover:bg-[#ec9100] transition-colors">
                ОТКРЫТЬ ИНСТРУМЕНТ
              </button>
              <div className="text-[10px] text-[#dbe3f0]/40 font-mono tracking-widest uppercase">СБОРКА: 1.0.42_STABLE</div>
            </div>
          </div>

          <div className="bg-[#1d2024] p-8 rounded-xl border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Cpu className="text-[#ffb155] w-24 h-24" />
            </div>
            <div className="relative z-10">
              <div className="text-[#dbe3f0]/40 text-[10px] font-bold tracking-[0.4em] uppercase mb-4">СТАТУС_СИСТЕМЫ</div>
              <h3 className="text-2xl font-headline font-bold text-white uppercase mb-4">КОНСТРУКТОР СТРАТЕГИЙ</h3>
              <p className="text-sm text-[#dbe3f0]/60 mb-6">Перетаскивайте пути гранат для всей вашей команды. Экспорт в форматы .json или .cfg.</p>
              <Link to="/builder" className="text-[#ffb155] text-xs font-bold tracking-widest uppercase hover:underline decoration-2 underline-offset-4">
                НАЧАТЬ СОЗДАНИЕ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
