export interface MapInfo {
  id: string;
  name: string;
  code: string;
  image: string;
  active?: boolean;
}

export interface Lineup {
  id: string;
  map: string;
  type: 'smoke' | 'flash' | 'molotov' | 'grenade';
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  rating: number;
  views: string;
  image: string;
  tickrate?: string;
  throwType?: string;
}

export interface Strategy {
  id: string;
  map: string;
  name: string;
  description: string;
  author: string;
  date: string;
  status: 'execute' | 'retake' | 'aggression' | 'defense';
  version: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'online' | 'offline' | 'idle';
  verified?: boolean;
}

export interface Group {
  id: string;
  name: string;
  members: number;
  status: 'active' | 'idle';
  icon: string;
}
