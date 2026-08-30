import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  FlaskConical, 
  BrainCircuit, 
  Timer, 
  Layers, 
  CheckCircle2, 
  TrendingUp, 
  Flame, 
  Award,
  BookOpen
} from 'lucide-react';
import { Course, UserStats } from '../types';

interface DashboardProps {
  courses: Course[];
  userStats: UserStats;
  onSelectCourse: (course: Course) => void;
  onNavigate: (view: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  courses,
  userStats,
  onSelectCourse,
  onNavigate
}) => {
  const featuredCourse = courses.find(c => c.featured) || courses[0];
  const recommendedCourses = courses.filter(c => c.id !== featuredCourse.id);

  return (
    <div id="dashboard-view" className="flex-1 p-6 lg:p-10 flex flex-col gap-10 overflow-y-auto max-w-7xl mx-auto w-full">
      {/* Featured Banner (Signature Natural Tones Hero) */}
      <div 
        id="featured-course-hero"
        className="relative min-h-[250px] lg:min-h-[280px] rounded-[36px] bg-[#4A5D4E] text-[#F8F7F2] p-8 lg:p-10 flex flex-col justify-center overflow-hidden shadow-sm"
      >
        {/* Organic Ambient Glow Shapes */}
        <div className="absolute top-[-20%] right-[-5%] w-[340px] h-[340px] bg-[#5A6D5E] rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[38%] w-[200px] h-[200px] bg-[#F8F7F2]/10 rounded-full border border-[#F8F7F2]/20 pointer-events-none" />
        <div className="absolute top-[20%] right-[20%] w-24 h-24 rounded-full border border-[#F8F7F2]/15 pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-80 bg-[#F8F7F2]/15 px-3 py-1 rounded-full backdrop-blur-xs">
              추천 코어 트랙 • FEATURED TRACK
            </span>
            <span className="text-xs text-[#D7CFC0]">• {featuredCourse.duration}</span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-serif font-normal mt-2 mb-3 leading-tight tracking-tight">
            {featuredCourse.title}
          </h2>
          <p className="text-xs lg:text-sm opacity-85 max-w-xl mb-6 leading-relaxed text-[#F8F7F2]/90">
            {featuredCourse.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              id="continue-learning-btn"
              onClick={() => onSelectCourse(featuredCourse)}
              className="bg-[#F8F7F2] text-[#4A5D4E] hover:bg-white px-8 py-3 rounded-full text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer group"
            >
              <span>이어서 학습하기 (Continue Learning)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="view-curriculum-btn"
              onClick={() => onNavigate('courses')}
              className="bg-transparent hover:bg-[#F8F7F2]/15 text-[#F8F7F2] border border-[#F8F7F2]/30 px-6 py-3 rounded-full text-xs sm:text-sm font-medium transition-all"
            >
              전체 커리큘럼 보기
            </button>
          </div>
        </div>
      </div>

      {/* Quick Overview Metric Cards (Natural Tones Flat Bento) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
        <div className="bg-white p-5 rounded-[28px] border border-[#E0DCD0] flex flex-col justify-between shadow-2xs">
          <div className="flex items-center justify-between text-[#8A8479] mb-3">
            <span className="text-xs font-medium uppercase tracking-wider">누적 학습 시간</span>
            <div className="w-8 h-8 rounded-xl bg-[#EFEDE7] flex items-center justify-center text-[#4A5D4E]">
              <Timer className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-serif font-bold text-[#2C2C2C]">{userStats.totalStudyHours}h</p>
            <p className="text-[11px] text-[#8A8479] mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-[#4A5D4E]" /> 지난주 대비 +4.5시간
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-[28px] border border-[#E0DCD0] flex flex-col justify-between shadow-2xs">
          <div className="flex items-center justify-between text-[#8A8479] mb-3">
            <span className="text-xs font-medium uppercase tracking-wider">습득 지식 토큰</span>
            <div className="w-8 h-8 rounded-xl bg-[#EFEDE7] flex items-center justify-center text-[#4A5D4E]">
              <BrainCircuit className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-serif font-bold text-[#2C2C2C]">
              {userStats.knowledgeTokens.toLocaleString()}
            </p>
            <p className="text-[11px] text-[#8A8479] mt-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#C89D66]" /> 상위 3% 학습자
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-[28px] border border-[#E0DCD0] flex flex-col justify-between shadow-2xs">
          <div className="flex items-center justify-between text-[#8A8479] mb-3">
            <span className="text-xs font-medium uppercase tracking-wider">퀴즈 정답률</span>
            <div className="w-8 h-8 rounded-xl bg-[#EFEDE7] flex items-center justify-center text-[#4A5D4E]">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-serif font-bold text-[#2C2C2C]">{userStats.accuracyRate}%</p>
            <p className="text-[11px] text-[#8A8479] mt-1">48개 문항 검증 완료</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-[28px] border border-[#E0DCD0] flex flex-col justify-between shadow-2xs">
          <div className="flex items-center justify-between text-[#8A8479] mb-3">
            <span className="text-xs font-medium uppercase tracking-wider">획득 수료증</span>
            <div className="w-8 h-8 rounded-xl bg-[#EFEDE7] flex items-center justify-center text-[#4A5D4E]">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-2xl lg:text-3xl font-serif font-bold text-[#2C2C2C]">{userStats.certificatesEarned}개</p>
            <p className="text-[11px] text-[#4A5D4E] font-medium mt-1 cursor-pointer" onClick={() => onNavigate('certificate')}>
              인증서 확인하기 →
            </p>
          </div>
        </div>
      </div>

      {/* Recommended Courses Track Grid (Design Match) */}
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="text-xl lg:text-2xl font-serif italic text-[#2C2C2C]">
              추천 학습 트랙 (Recommended for you)
            </h3>
            <p className="text-xs text-[#8A8479] mt-0.5">내 지식 수준과 학습 이력에 최적화된 AI 맞춤 커리큘럼입니다.</p>
          </div>
          <button 
            onClick={() => onNavigate('courses')}
            className="text-xs sm:text-sm text-[#4A5D4E] font-semibold border-b border-[#4A5D4E] pb-0.5 hover:opacity-80 transition-opacity"
          >
            전체 트랙 보기 (View all tracks)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommendedCourses.map(course => (
            <div
              key={course.id}
              id={`course-card-${course.id}`}
              onClick={() => onSelectCourse(course)}
              className="bg-white p-6 rounded-[32px] border border-[#E0DCD0] hover:border-[#4A5D4E] flex flex-col justify-between gap-5 group cursor-pointer transition-all duration-200 hover:shadow-sm"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-[#F8F7F2] rounded-2xl flex items-center justify-center text-2xl border border-[#E0DCD0]/60 group-hover:scale-105 transition-transform">
                    {course.icon}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest bg-[#EFEDE7] text-[#4A5D4E] font-bold px-3 py-1 rounded-full">
                    {course.levelKr} ({course.level})
                  </span>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#8A8479] font-bold mb-1">
                    {course.category} • {course.duration}
                  </p>
                  <h4 className="font-serif text-lg font-bold text-[#2C2C2C] leading-tight mb-2 group-hover:text-[#4A5D4E] transition-colors">
                    {course.title}
                  </h4>
                  <p className="text-xs text-[#8A8479] leading-relaxed line-clamp-2">
                    {course.description}
                  </p>
                </div>
              </div>

              {/* Course Progress & Community Meta */}
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="text-[#8A8479]">진행률</span>
                  <span className="font-bold text-[#4A5D4E]">{course.progress}%</span>
                </div>
                <div className="w-full bg-[#EFEDE7] h-1.5 rounded-full overflow-hidden mb-3">
                  <div 
                    className="bg-[#4A5D4E] h-full rounded-full transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E0DCD0]/60">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-[#EFEDE7] border-2 border-white flex items-center justify-center text-[9px] font-bold text-[#4A5D4E]">K</div>
                      <div className="w-6 h-6 rounded-full bg-[#D7CFC0] border-2 border-white flex items-center justify-center text-[9px] font-bold text-[#2C2C2C]">L</div>
                      <div className="w-6 h-6 rounded-full bg-[#4A5D4E] border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">M</div>
                    </div>
                    <span className="text-[10px] text-[#8A8479]">+{course.studentsCount.toLocaleString()} 수강생</span>
                  </div>
                  <span className="text-xs font-bold text-[#4A5D4E] flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                    학습 <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Labs & Tools Quick Bar */}
      <div className="bg-[#EFEDE7] p-6 lg:p-8 rounded-[32px] border border-[#E0DCD0] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#4A5D4E] text-white flex items-center justify-center text-xl shrink-0 shadow-xs">
            <FlaskConical className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#4A5D4E] font-bold">인터랙티브 실험실</span>
            <h4 className="text-xl font-serif font-bold text-[#2C2C2C] mt-0.5">
              실시간 AI 연구소 (Interactive Research Lab)
            </h4>
            <p className="text-xs text-[#8A8479] max-w-xl mt-1 leading-relaxed">
              토크나이저 BPE 분할, 어텐션 가중치 매트릭스, 프롬프트 엔지니어링 최적화 랩을 브라우저에서 실시간으로 직접 실험해보세요.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
          <button
            onClick={() => onNavigate('lab')}
            className="w-full md:w-auto bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#F8F7F2] px-6 py-3 rounded-full text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <FlaskConical className="w-4 h-4" />
            <span>실습 연구소 입장하기</span>
          </button>
        </div>
      </div>
    </div>
  );
};
