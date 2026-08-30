import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  HelpCircle, 
  Send, 
  RefreshCw, 
  Award, 
  BookOpen, 
  Layers, 
  Terminal,
  Cpu,
  Eye,
  Check,
  ChevronRight
} from 'lucide-react';
import { Course, Chapter } from '../types';
import { evaluateAndEnhancePrompt } from '../services/geminiService';

interface CoursePlayerProps {
  course: Course;
  allCourses: Course[];
  onSelectCourse: (c: Course) => void;
  onBackToDashboard: () => void;
  onOpenCertificateModal: () => void;
  onAskTutorWithContext: (context: string) => void;
}

export const CoursePlayer: React.FC<CoursePlayerProps> = ({
  course,
  allCourses,
  onSelectCourse,
  onBackToDashboard,
  onOpenCertificateModal,
  onAskTutorWithContext
}) => {
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'content' | 'interactive' | 'quiz'>('content');
  
  // Interactive sandbox state
  const currentChapter = course.chapters[selectedChapterIndex] || course.chapters[0];
  const [userPromptInput, setUserPromptInput] = useState(
    currentChapter.content.interactivePrompt?.initialCodeOrPrompt || ''
  );
  const [evaluatingPrompt, setEvaluatingPrompt] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<any>(null);

  // Quiz state
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [chapterCompletedMap, setChapterCompletedMap] = useState<Record<string, boolean>>({
    'ne-1': true,
    'ne-2': true,
    'nlp-1': true,
    'pe-1': true
  });

  const isCompleted = !!chapterCompletedMap[currentChapter.id];

  const handleChapterChange = (index: number) => {
    setSelectedChapterIndex(index);
    const newChap = course.chapters[index];
    setUserPromptInput(newChap.content.interactivePrompt?.initialCodeOrPrompt || '');
    setEvaluationResult(null);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
    setActiveTab('content');
  };

  const handleEvaluateSandbox = async () => {
    if (!userPromptInput.trim()) return;
    setEvaluatingPrompt(true);
    try {
      const result = await evaluateAndEnhancePrompt(userPromptInput);
      setEvaluationResult(result);
    } finally {
      setEvaluatingPrompt(false);
    }
  };

  const handleQuizOptionClick = (idx: number) => {
    if (quizSubmitted) return;
    setSelectedQuizOption(idx);
  };

  const handleQuizSubmit = () => {
    if (selectedQuizOption === null) return;
    setQuizSubmitted(true);
    if (selectedQuizOption === currentChapter.content.quiz.correctAnswer) {
      setChapterCompletedMap(prev => ({
        ...prev,
        [currentChapter.id]: true
      }));
    }
  };

  const renderVisualDiagram = () => {
    const type = currentChapter.content.diagramType || 'neural';
    if (type === 'attention') {
      return (
        <div className="bg-[#EFEDE7] p-5 rounded-2xl border border-[#E0DCD0] my-6">
          <p className="text-[11px] uppercase tracking-wider text-[#4A5D4E] font-bold mb-3 flex items-center gap-1.5">
            <Cpu className="w-4 h-4" /> 트랜스포머 Self-Attention 가중치 행렬 시뮬레이션
          </p>
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-xl bg-white border border-[#E0DCD0] font-mono">
              <p className="text-[10px] text-[#8A8479]">Query (Q)</p>
              <p className="font-bold text-[#4A5D4E]">"철수는"</p>
              <p className="text-[9px] text-[#8A8479] mt-1">[0.82, 0.14, 0.45]</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#E0DCD0] font-mono">
              <p className="text-[10px] text-[#8A8479]">Key (K)</p>
              <p className="font-bold text-[#2C2C2C]">"그것을"</p>
              <p className="text-[9px] text-[#8A8479] mt-1">[0.79, 0.20, 0.41]</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#4A5D4E] text-[#F8F7F2] font-mono shadow-xs">
              <p className="text-[10px] opacity-80">Attention (Softmax)</p>
              <p className="font-bold text-base">0.89 ★</p>
              <p className="text-[9px] opacity-70">강한 연관도</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#E0DCD0] font-mono">
              <p className="text-[10px] text-[#8A8479]">Value (V)</p>
              <p className="font-bold text-[#2C2C2C]">문맥 벡터 합성</p>
              <p className="text-[9px] text-[#8A8479] mt-1">Context Vector</p>
            </div>
          </div>
        </div>
      );
    }

    if (type === 'rag') {
      return (
        <div className="bg-[#EFEDE7] p-5 rounded-2xl border border-[#E0DCD0] my-6">
          <p className="text-[11px] uppercase tracking-wider text-[#4A5D4E] font-bold mb-3 flex items-center gap-1.5">
            <Layers className="w-4 h-4" /> RAG (검색 증강 생성) 파이프라인 흐름도
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="w-full sm:w-1/3 bg-white p-3 rounded-xl border border-[#E0DCD0] text-center">
              <span className="text-xl">🔍</span>
              <p className="font-bold mt-1 text-[#2C2C2C]">1. 벡터 검색</p>
              <p className="text-[10px] text-[#8A8479]">Cosine 유사도 Top-3 문서 청크 추출</p>
            </div>
            <div className="text-[#8A8479] font-bold">➔</div>
            <div className="w-full sm:w-1/3 bg-white p-3 rounded-xl border border-[#E0DCD0] text-center">
              <span className="text-xl">📄</span>
              <p className="font-bold mt-1 text-[#2C2C2C]">2. 컨텍스트 주입</p>
              <p className="text-[10px] text-[#8A8479]">프롬프트 내에 신뢰성 있는 지식 삽입</p>
            </div>
            <div className="text-[#8A8479] font-bold">➔</div>
            <div className="w-full sm:w-1/3 bg-[#4A5D4E] text-[#F8F7F2] p-3 rounded-xl text-center shadow-xs">
              <span className="text-xl">🛡️</span>
              <p className="font-bold mt-1">3. 무환각 답변</p>
              <p className="text-[10px] opacity-80">사실에 그라운딩된 정밀 출력</p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-[#EFEDE7] p-5 rounded-2xl border border-[#E0DCD0] my-6">
        <p className="text-[11px] uppercase tracking-wider text-[#4A5D4E] font-bold mb-3 flex items-center gap-1.5">
          <Cpu className="w-4 h-4" /> 다층 신경망(MLP) 신호 전달 및 순전파/역전파
        </p>
        <div className="flex items-center justify-around py-3 bg-white rounded-xl border border-[#E0DCD0]">
          <div className="text-center">
            <div className="w-10 h-10 rounded-full bg-[#EFEDE7] text-[#4A5D4E] border border-[#E0DCD0] flex items-center justify-center font-mono font-bold text-xs mx-auto mb-1">
              Xi
            </div>
            <p className="text-[10px] text-[#8A8479]">입력층 (Input)</p>
          </div>
          <div className="text-xs text-[#8A8479] font-mono">─ W1 ➔</div>
          <div className="text-center">
            <div className="w-10 h-10 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center font-mono font-bold text-xs mx-auto mb-1 shadow-xs">
              σ(z)
            </div>
            <p className="text-[10px] text-[#4A5D4E] font-bold">은닉 활성화층</p>
          </div>
          <div className="text-xs text-[#8A8479] font-mono">─ W2 ➔</div>
          <div className="text-center">
            <div className="w-10 h-10 rounded-full bg-[#EFEDE7] text-[#2C2C2C] border border-[#E0DCD0] flex items-center justify-center font-mono font-bold text-xs mx-auto mb-1">
              ŷ
            </div>
            <p className="text-[10px] text-[#8A8479]">예측 출력층</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="course-player-container" className="flex-1 flex flex-col lg:flex-row overflow-hidden h-full">
      {/* Left Chapter Syllabus Sidebar */}
      <div className="w-full lg:w-[320px] bg-[#EFEDE7] border-r border-[#E0DCD0] flex flex-col p-6 shrink-0 overflow-y-auto">
        <button
          onClick={onBackToDashboard}
          className="flex items-center gap-2 text-xs font-semibold text-[#8A8479] hover:text-[#2C2C2C] mb-6 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>대시보드로 돌아가기</span>
        </button>

        <div className="mb-6">
          <span className="text-[10px] uppercase tracking-widest bg-[#E0DCD0] text-[#4A5D4E] font-bold px-2.5 py-1 rounded-md">
            {course.category}
          </span>
          <h2 className="text-xl font-serif font-bold text-[#2C2C2C] mt-2 mb-1">
            {course.title}
          </h2>
          <p className="text-xs text-[#8A8479] leading-relaxed">
            {course.subtitle}
          </p>
        </div>

        {/* Course Switcher Pill */}
        <div className="mb-6">
          <label className="text-[11px] uppercase tracking-wider text-[#8A8479] font-bold block mb-2">
            다른 강좌로 전환
          </label>
          <select
            value={course.id}
            onChange={(e) => {
              const target = allCourses.find(c => c.id === e.target.value);
              if (target) onSelectCourse(target);
            }}
            className="w-full bg-white border border-[#E0DCD0] rounded-xl px-3 py-2 text-xs font-medium text-[#2C2C2C] outline-none focus:border-[#4A5D4E]"
          >
            {allCourses.map(c => (
              <option key={c.id} value={c.id}>
                {c.icon} {c.title} ({c.levelKr})
              </option>
            ))}
          </select>
        </div>

        {/* Chapter List */}
        <div className="flex flex-col gap-2 flex-1">
          <p className="text-[11px] uppercase tracking-widest text-[#8A8479] font-bold mb-1">
            커리큘럼 챕터 ({course.chapters.length}강)
          </p>
          {course.chapters.map((chap, idx) => {
            const isSelected = idx === selectedChapterIndex;
            const completed = !!chapterCompletedMap[chap.id];

            return (
              <button
                key={chap.id}
                id={`chapter-item-${chap.id}`}
                onClick={() => handleChapterChange(idx)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 group cursor-pointer ${
                  isSelected
                    ? 'bg-[#4A5D4E] text-[#F8F7F2] border-[#4A5D4E] shadow-sm font-semibold'
                    : 'bg-white/60 hover:bg-white border-[#E0DCD0] text-[#2C2C2C]'
                }`}
              >
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5 ${
                  completed
                    ? isSelected ? 'bg-white text-[#4A5D4E]' : 'bg-[#4A5D4E] text-white'
                    : isSelected ? 'bg-[#F8F7F2]/20 text-[#F8F7F2]' : 'bg-[#EFEDE7] text-[#8A8479]'
                }`}>
                  {completed ? '✓' : idx + 1}
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-xs font-medium truncate">
                    {chap.title}
                  </p>
                  <p className={`text-[10px] mt-0.5 flex items-center gap-1 ${
                    isSelected ? 'text-[#F8F7F2]/80' : 'text-[#8A8479]'
                  }`}>
                    <Clock className="w-2.5 h-2.5" /> {chap.duration}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Certificate Claim Button */}
        <div className="mt-6 pt-4 border-t border-[#E0DCD0]">
          <button
            onClick={onOpenCertificateModal}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-2xl bg-white hover:bg-[#F8F7F2] border border-[#E0DCD0] text-xs font-bold text-[#4A5D4E] shadow-2xs transition-all cursor-pointer"
          >
            <Award className="w-4 h-4 text-[#C89D66]" />
            <span>수료증 미리보기 & 발급</span>
          </button>
        </div>
      </div>

      {/* Right Lesson Content & Interactive Lab Area */}
      <div className="flex-1 flex flex-col overflow-y-auto p-6 lg:p-10 max-w-5xl mx-auto w-full">
        {/* Lesson Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E0DCD0]">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#8A8479] font-bold">
              {course.title} • {currentChapter.duration}
            </span>
            <h1 className="text-2xl lg:text-3xl font-serif font-bold text-[#2C2C2C] mt-1">
              {currentChapter.title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onAskTutorWithContext(`[강좌: ${course.title} - ${currentChapter.title}]\n이 챕터의 핵심 개념에 대해 심도 있는 질문을 하고 싶습니다.`)}
              className="flex items-center gap-2 bg-[#EFEDE7] hover:bg-[#E4E0D5] border border-[#E0DCD0] text-[#4A5D4E] px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI 튜터에게 챕터 질문</span>
            </button>

            {isCompleted && (
              <span className="flex items-center gap-1.5 bg-[#4A5D4E] text-[#F8F7F2] text-xs font-bold px-3 py-2 rounded-full shadow-2xs">
                <CheckCircle2 className="w-3.5 h-3.5" /> 이수 완료
              </span>
            )}
          </div>
        </div>

        {/* Tab Navigation (Theory / Sandbox / Quiz) */}
        <div className="flex items-center gap-2 mt-6 mb-8 border-b border-[#E0DCD0] pb-2">
          <button
            onClick={() => setActiveTab('content')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'content'
                ? 'bg-[#4A5D4E] text-[#F8F7F2] shadow-xs'
                : 'text-[#8A8479] hover:text-[#2C2C2C] hover:bg-[#EFEDE7]'
            }`}
          >
            📖 핵심 이론 & 심화 강의 (Lecture)
          </button>
          <button
            onClick={() => setActiveTab('interactive')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'interactive'
                ? 'bg-[#4A5D4E] text-[#F8F7F2] shadow-xs'
                : 'text-[#8A8479] hover:text-[#2C2C2C] hover:bg-[#EFEDE7]'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>대화형 프롬프트 실습 (Sandbox)</span>
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'quiz'
                ? 'bg-[#4A5D4E] text-[#F8F7F2] shadow-xs'
                : 'text-[#8A8479] hover:text-[#2C2C2C] hover:bg-[#EFEDE7]'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>개념 검증 퀴즈 (Quiz)</span>
          </button>
        </div>

        {/* TAB 1: Core Lecture Content */}
        {activeTab === 'content' && (
          <div className="flex flex-col gap-6 text-[#2C2C2C] leading-relaxed animate-fadeIn">
            {/* Overview Card */}
            <div className="bg-white p-6 lg:p-8 rounded-[28px] border border-[#E0DCD0] shadow-2xs">
              <h3 className="text-lg font-serif font-bold text-[#2C2C2C] mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4A5D4E]" /> 챕터 개요 (Overview)
              </h3>
              <p className="text-sm text-[#2C2C2C]/90 leading-relaxed">
                {currentChapter.content.overview}
              </p>
            </div>

            {/* Visual Interactive Diagram */}
            {renderVisualDiagram()}

            {/* Key Points */}
            <div className="bg-white p-6 lg:p-8 rounded-[28px] border border-[#E0DCD0] shadow-2xs">
              <h3 className="text-lg font-serif font-bold text-[#2C2C2C] mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4A5D4E]" /> 핵심 포인트 (Key Insights)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentChapter.content.keyPoints.map((pt, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#E0DCD0] flex flex-col gap-2">
                    <span className="text-xs font-serif font-bold text-[#4A5D4E]">0{i + 1}.</span>
                    <p className="text-xs text-[#2C2C2C] leading-normal font-medium">{pt}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Deep Dive Note */}
            <div className="bg-[#EFEDE7] p-6 lg:p-8 rounded-[28px] border border-[#E0DCD0]">
              <h4 className="font-serif text-base font-bold text-[#2C2C2C] mb-2">
                💡 심화 아키텍처 분석 (Deep Dive Note)
              </h4>
              <p className="text-xs sm:text-sm text-[#8A8479] leading-relaxed">
                {currentChapter.content.deepDive}
              </p>
            </div>

            {/* Next Step Action Bar */}
            <div className="flex items-center justify-between pt-6 mt-4 border-t border-[#E0DCD0]">
              <button
                disabled={selectedChapterIndex === 0}
                onClick={() => handleChapterChange(selectedChapterIndex - 1)}
                className="text-xs font-semibold text-[#8A8479] hover:text-[#2C2C2C] disabled:opacity-30 disabled:pointer-events-none"
              >
                ← 이전 챕터
              </button>

              <button
                onClick={() => setActiveTab('interactive')}
                className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#F8F7F2] px-6 py-2.5 rounded-full text-xs font-bold shadow-xs flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>대화형 실습으로 넘어가기</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: Interactive Sandbox */}
        {activeTab === 'interactive' && currentChapter.content.interactivePrompt && (
          <div className="flex flex-col gap-6 animate-fadeIn">
            <div className="bg-white p-6 lg:p-8 rounded-[28px] border border-[#E0DCD0] shadow-2xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#4A5D4E] font-bold">
                    AI 실습 미션
                  </span>
                  <h3 className="text-lg font-serif font-bold text-[#2C2C2C] mt-0.5">
                    {currentChapter.content.interactivePrompt.instruction}
                  </h3>
                </div>
                <div className="text-xs bg-[#EFEDE7] text-[#8A8479] px-3 py-1.5 rounded-full font-medium">
                  Gemini 실시간 채점 엔진
                </div>
              </div>

              {/* Prompt Editor Textarea */}
              <div className="relative">
                <textarea
                  id="sandbox-prompt-textarea"
                  value={userPromptInput}
                  onChange={(e) => setUserPromptInput(e.target.value)}
                  rows={6}
                  placeholder="프롬프트 또는 파이썬 코드를 작성/수정해보세요..."
                  className="w-full p-4 rounded-2xl bg-[#F8F7F2] border border-[#E0DCD0] focus:border-[#4A5D4E] focus:bg-white text-xs sm:text-sm font-mono text-[#2C2C2C] outline-none transition-all resize-y leading-relaxed"
                />
              </div>

              {/* Hint Bar */}
              <div className="mt-3 flex items-center gap-2 text-xs text-[#8A8479] bg-[#EFEDE7]/50 p-3 rounded-xl border border-[#E0DCD0]/60">
                <Sparkles className="w-4 h-4 text-[#C89D66] shrink-0" />
                <span><strong>Hint:</strong> {currentChapter.content.interactivePrompt.hint}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#E0DCD0]">
                <button
                  onClick={() => setUserPromptInput(currentChapter.content.interactivePrompt?.initialCodeOrPrompt || '')}
                  className="text-xs text-[#8A8479] hover:text-[#2C2C2C] flex items-center gap-1 font-medium"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> 초기화
                </button>

                <button
                  id="run-sandbox-btn"
                  onClick={handleEvaluateSandbox}
                  disabled={evaluatingPrompt || !userPromptInput.trim()}
                  className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#F8F7F2] px-6 py-2.5 rounded-full text-xs font-bold shadow-xs flex items-center gap-2 disabled:opacity-50 transition-all cursor-pointer"
                >
                  {evaluatingPrompt ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Gemini 분석 중...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>프롬프트 평가 & 실행</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Evaluation Result Feedback */}
            {evaluationResult && (
              <div className="bg-[#EFEDE7] p-6 lg:p-8 rounded-[28px] border border-[#E0DCD0] flex flex-col gap-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-lg font-bold text-[#2C2C2C] flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#4A5D4E]" /> AI 분석 결과 및 품질 스코어
                  </h4>
                  <span className="text-xs font-bold bg-[#4A5D4E] text-white px-3 py-1 rounded-full">
                    종합 완성도 {evaluationResult.effectiveness}%
                  </span>
                </div>

                {/* Metric Bars */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-[#E0DCD0]">
                    <span className="text-[#8A8479]">명확성 (Clarity)</span>
                    <p className="text-lg font-serif font-bold text-[#4A5D4E] mt-1">{evaluationResult.clarity}%</p>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-[#E0DCD0]">
                    <span className="text-[#8A8479]">구체성 (Specificity)</span>
                    <p className="text-lg font-serif font-bold text-[#4A5D4E] mt-1">{evaluationResult.specificity}%</p>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-[#E0DCD0]">
                    <span className="text-[#8A8479]">안전성 (Safety)</span>
                    <p className="text-lg font-serif font-bold text-[#4A5D4E] mt-1">{evaluationResult.safety}%</p>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-[#E0DCD0]">
                    <span className="text-[#8A8479]">효율성 (Efficiency)</span>
                    <p className="text-lg font-serif font-bold text-[#4A5D4E] mt-1">{evaluationResult.effectiveness}%</p>
                  </div>
                </div>

                {/* Suggestions */}
                <div className="bg-white p-4 rounded-2xl border border-[#E0DCD0]">
                  <p className="text-xs font-bold text-[#2C2C2C] mb-2">개선 권장사항 (Optimization Tips):</p>
                  <ul className="flex flex-col gap-1.5 text-xs text-[#2C2C2C]/90">
                    {evaluationResult.suggestions.map((s: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#4A5D4E]">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* AI Simulated Output */}
                <div className="bg-white p-4 rounded-2xl border border-[#E0DCD0]">
                  <p className="text-xs font-bold text-[#2C2C2C] mb-2">Gemini 모델 출력 결과:</p>
                  <div className="p-3 bg-[#F8F7F2] rounded-xl text-xs text-[#2C2C2C] font-mono whitespace-pre-wrap leading-relaxed">
                    {evaluationResult.aiResponse}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Chapter Quiz */}
        {activeTab === 'quiz' && (
          <div className="bg-white p-6 lg:p-8 rounded-[28px] border border-[#E0DCD0] flex flex-col gap-6 shadow-2xs animate-fadeIn">
            <div className="flex items-center justify-between pb-4 border-b border-[#E0DCD0]">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#4A5D4E] font-bold">
                  지식 확인 퀴즈
                </span>
                <h3 className="text-lg font-serif font-bold text-[#2C2C2C] mt-0.5">
                  {currentChapter.content.quiz.question}
                </h3>
              </div>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-3">
              {currentChapter.content.quiz.options.map((opt, idx) => {
                const isSelected = selectedQuizOption === idx;
                const isCorrect = idx === currentChapter.content.quiz.correctAnswer;
                
                let optionStyle = 'bg-[#F8F7F2] hover:bg-[#EFEDE7] border-[#E0DCD0] text-[#2C2C2C]';
                if (quizSubmitted) {
                  if (isCorrect) {
                    optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                  } else if (isSelected && !isCorrect) {
                    optionStyle = 'bg-red-50 border-red-400 text-red-900';
                  }
                } else if (isSelected) {
                  optionStyle = 'bg-[#4A5D4E] text-[#F8F7F2] border-[#4A5D4E] font-semibold';
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleQuizOptionClick(idx)}
                    className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer ${optionStyle}`}
                  >
                    <span>{idx + 1}. {opt}</span>
                    {quizSubmitted && isCorrect && (
                      <span className="text-emerald-700 font-bold text-xs">정답 ✓</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quiz Submit / Result */}
            {!quizSubmitted ? (
              <button
                onClick={handleQuizSubmit}
                disabled={selectedQuizOption === null}
                className="self-end bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#F8F7F2] px-6 py-2.5 rounded-full text-xs font-bold shadow-xs disabled:opacity-40 transition-all cursor-pointer"
              >
                정답 제출 및 채점하기
              </button>
            ) : (
              <div className="p-4 rounded-2xl bg-[#EFEDE7] border border-[#E0DCD0] animate-fadeIn">
                <p className="text-xs font-bold text-[#2C2C2C] mb-1">
                  {selectedQuizOption === currentChapter.content.quiz.correctAnswer ? '🎉 정답입니다!' : '🤔 아쉽습니다! 다시 해설을 읽어보세요.'}
                </p>
                <p className="text-xs text-[#8A8479] leading-relaxed">
                  {currentChapter.content.quiz.explanation}
                </p>

                {selectedChapterIndex < course.chapters.length - 1 && (
                  <button
                    onClick={() => handleChapterChange(selectedChapterIndex + 1)}
                    className="mt-4 bg-[#4A5D4E] text-[#F8F7F2] px-5 py-2 rounded-full text-xs font-bold hover:bg-[#3D4E41] transition-all flex items-center gap-1.5"
                  >
                    <span>다음 챕터로 진행</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
