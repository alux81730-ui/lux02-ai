import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  RefreshCw, 
  Copy, 
  Check, 
  Bot, 
  User, 
  Lightbulb, 
  Compass, 
  Code2, 
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { TutorPersona, TutorPersonaId, TutorMessage } from '../types';
import { TUTOR_PERSONAS } from '../data/courses';
import { queryAITutor } from '../services/geminiService';

interface AITutorProps {
  initialContext?: string;
  onClearContext?: () => void;
}

export const AITutor: React.FC<AITutorProps> = ({
  initialContext,
  onClearContext
}) => {
  const [selectedPersonaId, setSelectedPersonaId] = useState<TutorPersonaId>('socrates');
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: '안녕하세요, 학구적인 탐구자여. 저는 소크라테스 AI 멘토입니다. 어떤 인공지능 원리나 알고리즘에 대해 함께 사유해 보고 싶으신가요?',
      timestamp: '방금 전',
      persona: 'socrates',
      suggestedFollowUps: [
        '신경망에서 활성화 함수(Activation Function)가 왜 필수적인가요?',
        '트랜스포머의 Self-Attention은 왜 RNN보다 성능이 뛰어날까요?'
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activePersona = TUTOR_PERSONAS.find(p => p.id === selectedPersonaId) || TUTOR_PERSONAS[0];
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialContext) {
      setInputValue(initialContext);
      if (onClearContext) onClearContext();
    }
  }, [initialContext]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handlePersonaChange = (newPersonaId: TutorPersonaId) => {
    setSelectedPersonaId(newPersonaId);
    const newPersona = TUTOR_PERSONAS.find(p => p.id === newPersonaId) || TUTOR_PERSONAS[0];
    
    // Add persona transition greeting
    setMessages(prev => [
      ...prev,
      {
        id: `switch-${Date.now()}`,
        sender: 'ai',
        text: `[${newPersona.name} 모드로 전환되었습니다]\n${newPersona.tagline}`,
        timestamp: '방금 전',
        persona: newPersonaId,
        suggestedFollowUps: newPersona.sampleQuestions
      }
    ]);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    const userMsg: TutorMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await queryAITutor(
        activePersona,
        text,
        messages.map(m => ({ sender: m.sender, text: m.text }))
      );

      const aiMsg: TutorMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        persona: selectedPersonaId,
        suggestedFollowUps: response.suggestedFollowUps,
        codeSnippet: response.codeSnippet
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="ai-tutor-container" className="flex-1 flex flex-col lg:flex-row overflow-hidden h-full max-w-7xl mx-auto w-full p-4 lg:p-6 gap-6">
      {/* Left Persona Selector Panel */}
      <div className="w-full lg:w-[320px] bg-[#EFEDE7] rounded-[32px] border border-[#E0DCD0] p-6 flex flex-col shrink-0 overflow-y-auto">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center text-xs">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="text-xl font-serif font-bold text-[#2C2C2C]">AI 멘토 페르소나</h2>
        </div>
        <p className="text-xs text-[#8A8479] mb-6">
          학습 목적에 맞춰 최적의 교수법을 지닌 AI 멘토를 선택하세요.
        </p>

        <div className="flex flex-col gap-3 flex-1">
          {TUTOR_PERSONAS.map(p => {
            const isSelected = p.id === selectedPersonaId;
            return (
              <button
                key={p.id}
                id={`persona-btn-${p.id}`}
                onClick={() => handlePersonaChange(p.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#4A5D4E] text-[#F8F7F2] border-[#4A5D4E] shadow-sm'
                    : 'bg-white/70 hover:bg-white border-[#E0DCD0] text-[#2C2C2C]'
                }`}
              >
                <span className="text-2xl shrink-0 p-1 bg-white/20 rounded-xl">{p.avatar}</span>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold leading-tight truncate">{p.name}</p>
                  <p className={`text-[11px] mt-1 line-clamp-2 leading-relaxed ${
                    isSelected ? 'text-[#F8F7F2]/80' : 'text-[#8A8479]'
                  }`}>
                    {p.role}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Current Active Persona Info Box */}
        <div className="mt-6 p-4 rounded-2xl bg-white/80 border border-[#E0DCD0]">
          <span className="text-[10px] uppercase tracking-widest text-[#4A5D4E] font-bold">
            선택된 멘토 철학
          </span>
          <p className="text-xs font-serif italic text-[#2C2C2C] mt-1">
            "{activePersona.tagline}"
          </p>
        </div>
      </div>

      {/* Right Interactive Chat Stream */}
      <div className="flex-1 bg-white rounded-[32px] border border-[#E0DCD0] flex flex-col overflow-hidden shadow-2xs">
        {/* Chat Top Bar */}
        <div className="h-16 border-b border-[#E0DCD0] bg-[#F8F7F2] px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{activePersona.avatar}</span>
            <div>
              <p className="text-sm font-serif font-bold text-[#2C2C2C]">{activePersona.name}</p>
              <p className="text-[10px] text-[#4A5D4E] font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" /> 실시간 Gemini 지능 연동
              </p>
            </div>
          </div>

          <button
            onClick={() => setMessages([{
              id: 'reset-1',
              sender: 'ai',
              text: `${activePersona.name}와 새로운 대화를 시작합니다. 편하게 질문해 주세요!`,
              timestamp: '방금 전',
              persona: selectedPersonaId,
              suggestedFollowUps: activePersona.sampleQuestions
            }])}
            className="text-xs text-[#8A8479] hover:text-[#2C2C2C] flex items-center gap-1 font-medium transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> 대화 초기화
          </button>
        </div>

        {/* Messages Stream Container */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6 bg-[#FAF9F5]">
          {messages.map(msg => {
            const isAI = msg.sender === 'ai';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isAI ? 'self-start' : 'self-end flex-row-reverse'}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0 mt-1 shadow-2xs ${
                  isAI ? 'bg-[#4A5D4E] text-[#F8F7F2]' : 'bg-[#2C2C2C] text-[#F8F7F2]'
                }`}>
                  {isAI ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                {/* Bubble Container */}
                <div className="flex flex-col gap-2 max-w-2xl">
                  <div className={`p-4 sm:p-5 rounded-[24px] text-xs sm:text-sm leading-relaxed border ${
                    isAI
                      ? 'bg-white text-[#2C2C2C] border-[#E0DCD0] shadow-2xs'
                      : 'bg-[#4A5D4E] text-[#F8F7F2] border-[#4A5D4E]'
                  }`}>
                    <div className="whitespace-pre-wrap">{msg.text}</div>

                    {/* Code Snippet if present */}
                    {msg.codeSnippet && (
                      <div className="mt-4 rounded-2xl bg-[#1E1E1E] text-[#D4D4D4] p-4 font-mono text-xs overflow-x-auto relative">
                        <div className="flex justify-between items-center text-[10px] text-neutral-400 mb-2 border-b border-neutral-700 pb-1">
                          <span>Python / Architecture Snippet</span>
                          <button
                            onClick={() => handleCopyCode(msg.codeSnippet!, msg.id)}
                            className="flex items-center gap-1 text-neutral-300 hover:text-white"
                          >
                            {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedId === msg.id ? '복사됨' : '코드 복사'}</span>
                          </button>
                        </div>
                        <code>{msg.codeSnippet}</code>
                      </div>
                    )}
                  </div>

                  {/* Suggested Follow-up chips for AI replies */}
                  {isAI && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {msg.suggestedFollowUps.map((q, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendMessage(q)}
                          className="bg-[#EFEDE7] hover:bg-[#E0DCD0] border border-[#E0DCD0] text-[#4A5D4E] text-[11px] font-medium px-3 py-1.5 rounded-full flex items-center gap-1 transition-all cursor-pointer"
                        >
                          <Sparkles className="w-3 h-3 text-[#C89D66]" />
                          <span>{q}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  <span className={`text-[10px] text-[#8A8479] ${isAI ? 'self-start' : 'self-end'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Loading Typing Indicator */}
          {isLoading && (
            <div className="flex gap-3 self-start max-w-xl">
              <div className="w-8 h-8 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center text-xs shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-[24px] bg-white border border-[#E0DCD0] flex items-center gap-2 shadow-2xs">
                <div className="w-2 h-2 rounded-full bg-[#4A5D4E] animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-[#4A5D4E] animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-[#4A5D4E] animate-bounce [animation-delay:0.4s]" />
                <span className="text-xs text-[#8A8479] ml-1">멘토가 심도 있게 사유하는 중...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-[#F8F7F2] border-t border-[#E0DCD0] shrink-0">
          <form
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="flex items-center gap-2"
          >
            <input
              id="tutor-chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={`${activePersona.name}에게 AI 원리나 코드를 질문하세요...`}
              disabled={isLoading}
              className="flex-1 bg-white border border-[#E0DCD0] focus:border-[#4A5D4E] rounded-full px-5 py-3 text-xs sm:text-sm text-[#2C2C2C] placeholder-[#8A8479] outline-none shadow-2xs transition-all"
            />

            <button
              id="tutor-send-btn"
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="bg-[#4A5D4E] hover:bg-[#3D4E41] disabled:opacity-40 text-[#F8F7F2] p-3 rounded-full shadow-xs transition-all cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
