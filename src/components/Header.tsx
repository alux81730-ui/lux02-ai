import React, { useState } from 'react';
import { Search, Flame, Sparkles, Bell, Globe } from 'lucide-react';
import { UserStats } from '../types';

interface HeaderProps {
  userStats: UserStats;
  onSearch: (query: string) => void;
  onOpenTutor: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  userStats,
  onSearch,
  onOpenTutor
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [lang, setLang] = useState<'KR' | 'EN'>('KR');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <header 
      id="app-header"
      className="h-20 border-b border-[#E0DCD0] bg-[#F8F7F2]/90 backdrop-blur-sm flex items-center justify-between px-8 shrink-0 z-10 sticky top-0"
    >
      {/* Title & Greeting */}
      <div className="flex items-baseline gap-3">
        <h1 className="text-2xl lg:text-3xl font-serif italic text-[#2C2C2C] font-normal tracking-tight">
          Good morning, {userStats.name.split(' ')[0]}.
        </h1>
        <span className="hidden md:inline text-xs text-[#8A8479] font-medium tracking-wide">
          오늘의 AI 학습 목표: 프롬프트 최적화 & Self-Attention 실습
        </span>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative">
          <input
            id="knowledge-search-input"
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="AI 지식, 알고리즘, 프롬프트 검색..."
            className="bg-[#EFEDE7] text-[#2C2C2C] placeholder-[#8A8479] border border-[#E0DCD0] focus:border-[#4A5D4E] focus:bg-white rounded-full py-2 pl-10 pr-4 text-xs md:text-sm w-48 md:w-72 focus:ring-2 focus:ring-[#4A5D4E]/20 transition-all outline-none"
          />
          <Search className="w-4 h-4 text-[#8A8479] absolute left-3.5 top-2.5 pointer-events-none" />
          {searchQuery && (
            <button 
              onClick={() => { setSearchQuery(''); onSearch(''); }}
              className="absolute right-3 top-2 text-xs text-[#8A8479] hover:text-[#2C2C2C]"
            >
              ✕
            </button>
          )}
        </div>

        {/* AI Quick Mentor Button */}
        <button
          id="header-ai-quick-btn"
          onClick={onOpenTutor}
          className="hidden sm:flex items-center gap-2 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#F8F7F2] px-4 py-2 rounded-full text-xs font-semibold shadow-xs transition-all hover:shadow cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>AI 소크라테스 튜터</span>
        </button>

        {/* Streak Counter */}
        <div 
          className="flex items-center gap-1.5 bg-[#EFEDE7] border border-[#E0DCD0] px-3 py-1.5 rounded-full text-xs font-semibold text-[#2C2C2C]"
          title={`${userStats.streakDays}일 연속 학습 중!`}
        >
          <Flame className="w-4 h-4 text-[#C06C52] fill-[#C06C52]" />
          <span>{userStats.streakDays}일 스트릭</span>
        </div>

        {/* Language Switcher */}
        <button
          id="header-lang-btn"
          onClick={() => setLang(lang === 'KR' ? 'EN' : 'KR')}
          className="w-9 h-9 rounded-full border border-[#E0DCD0] bg-[#EFEDE7] hover:bg-white text-xs font-serif font-bold text-[#4A5D4E] flex items-center justify-center transition-all cursor-pointer shadow-xs"
          title="언어 설정 (KR / EN)"
        >
          {lang}
        </button>
      </div>
    </header>
  );
};
