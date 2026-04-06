import { MapInfo, Lineup, Strategy, TeamMember, Group } from './types';

export const MAPS: MapInfo[] = [
  { id: 'mirage', name: 'MIRAGE', code: 'DE_MIRAGE', image: 'https://static.wikia.nocookie.net/cswiki/images/a/a1/Mirage_CS2_A_Site.png', active: true },
  { id: 'dust2', name: 'DUST II', code: 'DE_DUST2', image: 'https://static.wikia.nocookie.net/cswiki/images/4/42/Dust2_CS2_A_Site.png' },
  { id: 'inferno', name: 'INFERNO', code: 'DE_INFERNO', image: 'https://static.wikia.nocookie.net/cswiki/images/9/9a/Inferno_CS2_A_Site.png' },
  { id: 'nuke', name: 'NUKE', code: 'DE_NUKE', image: 'https://static.wikia.nocookie.net/cswiki/images/2/2b/Nuke_CS2_A_Site.png' },
  { id: 'vertigo', name: 'VERTIGO', code: 'DE_VERTIGO', image: 'https://static.wikia.nocookie.net/cswiki/images/5/52/Vertigo_CS2_A_Site.png' },
  { id: 'ancient', name: 'ANCIENT', code: 'DE_ANCIENT', image: 'https://static.wikia.nocookie.net/cswiki/images/0/0a/Ancient_CS2_A_Site.png' },
  { id: 'anubis', name: 'ANUBIS', code: 'DE_ANUBIS', image: 'https://static.wikia.nocookie.net/cswiki/images/2/2d/Anubis_CS2_A_Site.png' },
];

export const LINEUPS: Lineup[] = [
  {
    id: 'l1',
    map: 'MIRAGE',
    type: 'smoke',
    name: 'ДЫМ НА А-САЙТ ИЗ ПАЛАСОВ',
    description: 'Идеальный дым для захода в паласы, перекрывает КТ.',
    difficulty: 'easy',
    rating: 4.9,
    views: '2.4K',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCI8CTsDus3l0qLGpZcrsPvn7Ej_4wRMqWjjV1mP_5vCpa7xBwNFNORKVgEJ1NfSBIKlQQXG2yTAIVRJ3-f4US0BTMWCUCj9xPshpel23-oW16jxWD5zkGy69633P92ir24c1II2OpLe2e-c48BHADquv4HYvMgiE21QhYPf8MSYy2bMYKwp4q1lXkC7LWEw2vYAQ1z4xZ3WnAcLCub8m-6ezP0HOrMVGJeX2m2YS6_iCQhdP8_Vz9A-A-SZLo-8s8Rb6cK-YrhtBOW',
    tickrate: '64-TICK',
    throwType: 'JUMPTHROW'
  },
  {
    id: 'l2',
    map: 'DUST II',
    type: 'flash',
    name: 'ПОП-ФЛЕШ НА ДЛИНУ А ИЗ ДВЕРЕЙ',
    description: 'Мгновенная флешка для дверей на длине А, слепит всех удерживающих позицию.',
    difficulty: 'medium',
    rating: 4.7,
    views: '1.1K',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD3wIEBdho8zpwGfJ3cwE7IAU5pdE8ZZxc_16NbL76WkjVqhlCCypjjobvmWpVGTx8HHTXgu50nIONeJPE7lJxuqUCXgD1rz0ibe7JH6AIK1N0oBhjfAMNXgGl2FEBpK3VdM99qYworQHFOyzuB5ZY6GZXgsDEjxkuUjNkhoAgTBPZilSG8CSwPVHFyETKsEzBqZuJ7lLVUxFHKUd3IO-5SPFY8VtUFpMu92zb9QSeNtXbirA4TG49G6JxKtkbTTFqMiASiVp6lG6b',
    tickrate: '128-TICK',
    throwType: 'БРОСОК НА БЕГУ'
  },
  {
    id: 'l3',
    map: 'INFERNO',
    type: 'molotov',
    name: 'МОЛОТОВ НА КТ-СПАВН С БАНАНА',
    description: 'Безопасно очищает КТ-спавн с банана.',
    difficulty: 'hard',
    rating: 5.0,
    views: '800',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoiyCrIcFyW2zK4yux3QlTb_Et0af3l0P_-Pz9QN7wqyBNz2x4_FAuzKda2_HNjuhwb56X4dRXkdcY0uAaCFJJ3KXn7BNzuU0E1Rz-pAEw-PPKGYcT5FRhz9FPDF3WlHzq07LDjk8CbipKj2jt-F2BBCKmEmYBVPvNnMmy-HrGlYndas4Ph4_9ZU91DS7fIN-lfowiTLDQwWBpbFxcFlOosEOpg_TLn932OHCM0EDEheJIwlZ1Ge3TUAp05-6JXA7ufAJ8d2GXWlrS',
    tickrate: 'SUB-TICK'
  },
  {
    id: 'l4',
    map: 'ANCIENT',
    type: 'grenade',
    name: 'ДВОЙНАЯ ХАЕШКА В ПОНЧИК',
    description: 'Сет из двух гранат для зачистки пончика.',
    difficulty: 'medium',
    rating: 4.5,
    views: '1.2K',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQlJaSGYFiSfgijmXIveFNayeWCTtjqQWgdUvjKmEJ8gzuhnGGIap61ug1jb-Mcw00XcuuObRNjFFOpyDVbcpio4oFXRf1Pv4eNqm2hrbsFkwoWPBVIKbAXdKm3TWl_shmW_ZUaKZBsixlyc2AyL5O_S2bcUTAz6RSU6MwlwLkkePxZA2PejJQq1Hl-z5pLvem6DAVCs9pi0fUdjQIQYHjK6MQYqTQnxx3oSrWyVz32jLMwGMUl26EIuEWZ0bY1DI2KejdaoHwkC6s',
    tickrate: '64-TICK'
  },
  {
    id: 'l5',
    map: 'MIRAGE',
    type: 'smoke',
    name: 'ДЫМ В ДЖУНГЛИ С КРЫШИ Т',
    description: 'Важнейший дым для выхода на А, перекрывает обзор из джунглей и коннектора.',
    difficulty: 'medium',
    rating: 4.8,
    views: '3.1K',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCI8CTsDus3l0qLGpZcrsPvn7Ej_4wRMqWjjV1mP_5vCpa7xBwNFNORKVgEJ1NfSBIKlQQXG2yTAIVRJ3-f4US0BTMWCUCj9xPshpel23-oW16jxWD5zkGy69633P92ir24c1II2OpLe2e-c48BHADquv4HYvMgiE21QhYPf8MSYy2bMYKwp4q1lXkC7LWEw2vYAQ1z4xZ3WnAcLCub8m-6ezP0HOrMVGJeX2m2YS6_iCQhdP8_Vz9A-A-SZLo-8s8Rb6cK-YrhtBOW',
    tickrate: '128-TICK',
    throwType: 'JUMPTHROW'
  },
  {
    id: 'l6',
    map: 'MIRAGE',
    type: 'smoke',
    name: 'ДЫМ НА СТУПЕНИ С КРЫШИ Т',
    description: 'Перекрывает обзор со ступеней при выходе на А.',
    difficulty: 'easy',
    rating: 4.9,
    views: '2.8K',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCI8CTsDus3l0qLGpZcrsPvn7Ej_4wRMqWjjV1mP_5vCpa7xBwNFNORKVgEJ1NfSBIKlQQXG2yTAIVRJ3-f4US0BTMWCUCj9xPshpel23-oW16jxWD5zkGy69633P92ir24c1II2OpLe2e-c48BHADquv4HYvMgiE21QhYPf8MSYy2bMYKwp4q1lXkC7LWEw2vYAQ1z4xZ3WnAcLCub8m-6ezP0HOrMVGJeX2m2YS6_iCQhdP8_Vz9A-A-SZLo-8s8Rb6cK-YrhtBOW',
    tickrate: '64-TICK',
    throwType: 'БРОСОК С МЕСТА'
  },
  {
    id: 'l7',
    map: 'MIRAGE',
    type: 'flash',
    name: 'ПОП-ФЛЕШ НА А-САЙТ С РАМПЫ',
    description: 'Слепит всех, кто играет под паласами или на дефолте.',
    difficulty: 'easy',
    rating: 4.6,
    views: '1.5K',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD3wIEBdho8zpwGfJ3cwE7IAU5pdE8ZZxc_16NbL76WkjVqhlCCypjjobvmWpVGTx8HHTXgu50nIONeJPE7lJxuqUCXgD1rz0ibe7JH6AIK1N0oBhjfAMNXgGl2FEBpK3VdM99qYworQHFOyzuB5ZY6GZXgsDEjxkuUjNkhoAgTBPZilSG8CSwPVHFyETKsEzBqZuJ7lLVUxFHKUd3IO-5SPFY8VtUFpMu92zb9QSeNtXbirA4TG49G6JxKtkbTTFqMiASiVp6lG6b',
    tickrate: 'SUB-TICK',
    throwType: 'БРОСОК НА БЕГУ'
  }
];

export const STRATEGIES: Strategy[] = [
  {
    id: 's1',
    map: 'MIRAGE',
    name: 'ВЫХОД НА А (MIRAGE)',
    description: 'Стандартная раскидка дымов на Ступени, Джунгли и КТ. Тройной выход с Рампы и Паласов одновременно на 1:20.',
    author: 'V_PHANTOM',
    date: '2024.08.12',
    status: 'execute',
    version: 'V4.2 ПЕРЕСМОТРЕНО',
    image: 'https://static.wikia.nocookie.net/cswiki/images/a/a1/Mirage_CS2_A_Site.png'
  },
  {
    id: 's2',
    map: 'INFERNO',
    name: 'РЕТЕЙК Б (INFERNO)',
    description: 'Координация из КТ и Банана. Требуется молотов в Темную и Нью-бокс.',
    author: 'V_PHANTOM',
    date: '2024.08.15',
    status: 'retake',
    version: 'V2.4 ПЕРЕСМОТРЕНО',
    image: 'https://static.wikia.nocookie.net/cswiki/images/9/9a/Inferno_CS2_A_Site.png'
  },
  {
    id: 's3',
    map: 'OVERPASS',
    name: 'БЫСТРАЯ АГРЕССИЯ Б',
    description: 'Давление в начале раунда через Монстр. Требуется разделение 2-1-2.',
    author: 'V_PHANTOM',
    date: '2024.08.20',
    status: 'aggression',
    version: 'НОВЫЙ_ПЛАН',
    image: 'https://static.wikia.nocookie.net/cswiki/images/1/1b/Overpass_CS2_B_Site.png'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 'm1', name: 'V_PHANTOM', role: 'КАПИТАН / СТРАТЕГ', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvM-MLQZtYdDe_PyNFja0ltTr3A_5xid4Q5nWf4U7hHZiTMq5futlDvKa87aN2rvR9fEAkAObWJvSPrlQl2PeonLlNszPOHl41Su6BsXCU3aFTWFqLqFva07ObWLU613TIxwDtoPpOkXsk10ea-6hoHraPVXeb1ZGRq_8nMXDu07ezestrQrh7zFOlcp8Z6c9SAnqiCufeP6jRiRhraA6q7zwC-oOI2DZYeFad6DYdGj_kpERiDcXWeCj2Zs2tsjC8yyHc0HrnuRgE', status: 'online', verified: true },
  { id: 'm2', name: 'KINETIC_', role: 'СНАЙПЕР', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHT0SObimqYDNtdi5WOGdyiSDjzbxR2PqvPZyZWQA3_grf_0X8ajL550YDCHmo9xdvD9z_zK4dOsp7tdzFIoRGCFB53EN3sv0TvL_vZuscLsOvIsgGKK1dfsal8pfvKb24gzXDqgRk6xKAhQnXvtyX9GsqHUzOLJZhhGmBDzIy3gcEuET9qm-op0yr9EtI9hSca-Xet1xOXS6HcY3mvwQpyEho8TwX-bDu4IcxTvFuN1vSTAPwrLgowbgB4b_VFnXaPuQoBh6dM2da', status: 'online' },
  { id: 'm3', name: 'NOVA_99', role: 'ЭНТРИ-ФРАГГЕР', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnfrsOrN8D_eJH1sTZtBHNtItakdz-ISDq3AOvVlr_qS9l5OQJaLsnUGZ0S4CdZ6yfPFWefRXiTzTc8yrE3rnGNBJcXvEy_lTVLQh8cHZdkgNy4hCaulesaPTZUtlRA8ABUBIR8nroSSkC23feHPqXXSA5sTFIPpB4COSK_nZPoSMusWbSpQCb_6zKRTY8IC6eHhLy_Q5kLIVtFbPEyMvXGLMIesJ_KBckZpI3-rZIqfvAtKntQF5f_dQtvu89WgG6bz5vuEUu4XvK', status: 'online' },
  { id: 'm4', name: 'DR_SMILE', role: 'САППОРТ', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjpUE26MgQg8azYjNvmXiT-rEcm71i4qUtCZf1V-_60I-nhxYP5QJRykcpDYWO1RLwDShNLWD133jLu8D4ewkGvfFmmll_ag9Rqxa1w_QyJQgv02hMK3KxgCstqZq9qtUO6FCEJDeJ-UUzLdtzhT6rLpnX_NQdZmVP4PVSqvNW8na_lKylYb_35QYWc7ZeEmAoGtO4YlHQobvfQ4tO2tyzWFa361OyuA5eNyULaV9AvgTiL1jLcG8rI4Hvjwvzeh-CH0ICDXesClW', status: 'offline' },
];

export const GROUPS: Group[] = [
  { id: 'g1', name: 'Команда Vortex', members: 5, status: 'active', icon: 'groups' },
  { id: 'g2', name: 'Казуальные Фраггеры', members: 12, status: 'idle', icon: 'sports_esports' },
  { id: 'g3', name: 'Глобальная Академия', members: 3, status: 'active', icon: 'shield' },
];
