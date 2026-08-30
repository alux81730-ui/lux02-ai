import React from 'react';
import { 
  Compass, 
  BookOpen, 
  FlaskConical, 
  Bot, 
  Award, 
  Network, 
  SlidersHorizontal,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { UserStats } from '../types';

export type NavView = 'dashboard' | 'courses' | 'tutor' | 'lab' | 'quiz' | 'knowledge' | 'certificate';

interface SidebarProps {
  currentView: NavView;
  onSelectView: (view: NavView) => void;
  userStats: UserStats;
  activeCourseProgress?: number;
  onOpenCertificateModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onSelectView,
  userStats,
  activeCourseProgress = 65,
  onOpenCertificateModal
}) => {
  const navItems = [
    { id: 'dashboard' as NavView, label: '대시보드 (Dashboard)', icon: Compass, badge: 'Home' },
    { id: 'courses' as NavView, label: '인터랙티브 강좌 (Courses)', icon: BookOpen, badge: '4개 과정' },
    { id: 'tutor' as NavView, label: '소크라테스 AI 멘토', icon: Bot, badge: '실시간' },
    { id: 'lab' as NavView, label: 'AI 인터랙티브 랩 (Lab)', icon: FlaskConical, badge: '3개 실습' },
    { id: 'quiz' as NavView, label: 'AI 퀴즈 & 평가 (Arena)', icon: SlidersHorizontal, badge: 'AI 채점' },
    { id: 'knowledge' as NavView, label: 'AI 지식 그래프 (Map)', icon: Network, badge: '시각화' },
  ];

  return (
    <aside 
      id="app-sidebar"
      className="w-[280px] h-screen bg-[#EFEDE7] border-r border-[#E0DCD0] flex flex-col p-6 select-none shrink-0 z-20 overflow-y-auto"
    >
      {/* Brand Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-[#4A5D4E] rounded-full flex items-center justify-center text-white text-sm font-serif italic shadow-sm">
          AI
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-2xl font-serif font-semibold tracking-tight text-[#2C2C2C]">Ethos</span>
            <span className="text-[10px] bg-[#D7CFC0] text-[#4A5D4E] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Edu</span>
          </div>
          <p className="text-[10px] text-[#8A8479] font-medium tracking-wide">AI Learning & Research Platform</p>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex flex-col gap-6 flex-1">
        <div className="flex flex-col gap-1.5">
          <p className="text-[11px] uppercase tracking-widest text-[#8A8479] mb-2 font-bold px-3">
            학습 메뉴 (Menu)
          </p>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => onSelectView(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all text-left group ${
                  isActive 
                    ? 'bg-[#4A5D4E] text-[#F8F7F2] shadow-sm font-semibold' 
                    : 'text-[#2C2C2C]/80 hover:bg-[#E4E0D5] hover:text-[#2C2C2C]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-[#F8F7F2]' : 'text-[#8A8479] group-hover:text-[#4A5D4E]'}`} />
                  <span className="truncate">{item.label}</span>
                </div>
                {isActive && (
                  <div className="w-1.5 h-1.5 bg-[#F8F7F2] rounded-full shrink-0 animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {/* Current Focus Track Widget */}
        <div className="flex flex-col gap-2 mt-4">
          <p className="text-[11px] uppercase tracking-widest text-[#8A8479] mb-1 font-bold px-3">
            진행 중인 코어 코스
          </p>
          <div 
            onClick={() => onSelectView('courses')}
            className="bg-white/70 hover:bg-white p-4 rounded-2xl border border-[#E0DCD0] transition-all cursor-pointer shadow-xs group"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] uppercase tracking-wider text-[#4A5D4E] font-semibold">인증 트랙</span>
              <span className="text-[11px] font-bold text-[#4A5D4E]">{activeCourseProgress}%</span>
            </div>
            <p className="text-xs font-serif font-bold text-[#2C2C2C] mb-2 truncate group-hover:text-[#4A5D4E] transition-colors">
              신경망의 철학과 윤리
            </p>
            <div className="w-full bg-[#D7CFC0] h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-[#4A5D4E] h-full rounded-full transition-all duration-500" 
                style={{ width: `${activeCourseProgress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-[#E0DCD0]/60">
              <span className="text-[10px] text-[#8A8479] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-[#4A5D4E]" /> 3/6 챕터 완료
              </span>
              <span className="text-[10px] font-semibold text-[#4A5D4E] flex items-center group-hover:translate-x-0.5 transition-transform">
                이어보기 <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>

        {/* Certificate Quick Action */}
        <div className="mt-2">
          <button
            id="sidebar-cert-btn"
            onClick={onOpenCertificateModal}
            className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-[#E6E1D4] hover:bg-[#DCD5C4] border border-[#D7CFC0] text-left transition-all text-xs font-medium text-[#2C2C2C] group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-xl bg-[#4A5D4E]/10 flex items-center justify-center text-[#4A5D4E]">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-[#2C2C2C]">공식 이수 인증서</p>
                <p className="text-[10px] text-[#8A8479]">2개 수료증 발급 완료</p>
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#8A8479] group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </nav>

      {/* User Footer Card */}
      <div className="mt-auto pt-6 border-t border-[#E0DCD0]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#4A5D4E] text-[#F8F7F2] flex items-center justify-center font-serif font-bold text-sm shrink-0 shadow-sm ring-2 ring-white">
            HW
          </div>
          <div className="overflow-hidden flex-1">
            <p className="text-sm font-semibold text-[#2C2C2C] truncate">{userStats.name}</p>
            <p className="text-[11px] text-[#8A8479] truncate">{userStats.title}</p>
          </div>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 ring-4 ring-emerald-100 shrink-0" title="학습 중" />
        </div>
      </div>
    </aside>
  );
};
