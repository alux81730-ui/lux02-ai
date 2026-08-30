import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  RefreshCw, 
  Award, 
  HelpCircle,
  Timer,
  ChevronRight,
  TrendingUp
} from 'lucide-react';

interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const QUIZ_BANK: QuizQuestion[] = [
  {
    id: 1,
    category: '트랜스포머 & LLM',
    question: '트랜스포머(Transformer) 아키텍처의 Multi-Head Attention이 문맥 파악에 유리한 결정적 이유는?',
    options: [
      '문장 내 단어들을 병렬로 처리하면서 문법적, 의미론적, 지칭 관계 등 서로 다른 표현 하위 공간(Subspaces)의 정보를 동시에 포착할 수 있어서',
      '단어를 항상 알파벳 순서대로 정렬하여 처리하기 때문에',
      '모든 토큰의 가중치를 0으로 초기화할 수 있어서',
      '데이터베이스 SQL 쿼리를 직접 실행하기 때문에'
    ],
    correct: 0,
    explanation: 'Multi-Head Attention은 서로 다른 가중치 행렬로 선형 투영된 여러 개의 헤드를 통해 문장의 문법적 구조, 대명사 상호 참조, 문맥적 의미 등을 다각도로 동시에 학습합니다.'
  },
  {
    id: 2,
    category: '프롬프트 엔지니어링',
    question: '언어 모델에게 "단계별로 생각해보자(Let\'s think step by step)"는 지시를 주어 추론 능력을 극대화하는 기법은?',
    options: [
      'Chain-of-Thought (CoT) 프롬프팅',
      'Zero-Shot 프롬프팅',
      'Random Token Dropout',
      'Greedy Decoding'
    ],
    correct: 0,
    explanation: 'Chain-of-Thought(CoT)는 복잡한 다단계 논리/수학 문제를 단계별 사고 과정(Reasoning Steps)으로 분할하여 최종 정답을 유도하는 대표적인 프롬프팅 기법입니다.'
  },
  {
    id: 3,
    category: 'AI 윤리 & 환각',
    question: 'RAG(검색 증강 생성) 시스템에서 코사인 유사도(Cosine Similarity)를 사용하는 주된 목적은 무엇일까요?',
    options: [
      '사용자의 질문 벡터와 벡터 DB에 저장된 문서 청크 벡터 간의 의미론적 유사성을 계산하여 가장 관련성 높은 문서를 검색하기 위해',
      '문서의 오탈자를 자동으로 맞춤법 검사하기 위해',
      'GPU 팬 회전 속도를 최적화하기 위해',
      '사용자 비밀번호를 암호화하기 위해'
    ],
    correct: 0,
    explanation: '코사인 유사도는 고차원 임베딩 공간에서 두 벡터 간 각도의 코사인 값을 측정하여, 문서의 절대적인 길이와 무관하게 주제적/의미론적 유사도를 정확히 산출합니다.'
  },
  {
    id: 4,
    category: '모델 경량화',
    question: '거대 언어 모델의 가중치를 FP32에서 INT8로 양자화(Quantization)할 때 얻는 가장 큰 실무적 이점은?',
    options: [
      'VRAM 메모리 점유율을 약 75% 절감하고 모바일/엣지 기기에서의 추론 처리량을 대폭 향상시킴',
      '파인튜닝에 필요한 학습 데이터 양이 100배 증가함',
      '모델의 언어 번역 능력이 자동으로 10배 정밀해짐',
      '인터넷 연결이 필요 없게 됨'
    ],
    correct: 0,
    explanation: '가중치당 비트 수가 32비트에서 8비트로 감소하여 GPU 메모리(VRAM) 사용량이 1/4로 줄어들고, 정수 연산 가속기를 통해 추론 지연 시간(Latency)이 단축됩니다.'
  }
];

export const QuizArena: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [answersHistory, setAnswersHistory] = useState<{ isCorrect: boolean; question: string }[]>([]);

  const currentQ = QUIZ_BANK[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
  };

  const handleSubmit = () => {
    if (selectedOpt === null || isAnswered) return;
    setIsAnswered(true);

    const isCorrect = selectedOpt === currentQ.correct;
    if (isCorrect) setScore(prev => prev + 25);

    setAnswersHistory(prev => [...prev, { isCorrect, question: currentQ.question }]);
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_BANK.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setAnswersHistory([]);
  };

  return (
    <div id="quiz-arena-view" className="flex-1 p-6 lg:p-10 flex flex-col gap-8 max-w-4xl mx-auto w-full overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E0DCD0]">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[#4A5D4E] font-bold">
            AI Knowledge Diagnostic Arena
          </span>
          <h2 className="text-2xl lg:text-3xl font-serif font-bold text-[#2C2C2C] mt-1">
            AI 지식 진단 평가 & 아레나
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#EFEDE7] border border-[#E0DCD0] px-4 py-2 rounded-full text-xs font-semibold text-[#2C2C2C]">
            현재 스코어: <strong className="text-[#4A5D4E]">{score}점</strong>
          </div>
        </div>
      </div>

      {!quizFinished ? (
        <div className="bg-white p-6 lg:p-10 rounded-[36px] border border-[#E0DCD0] flex flex-col gap-6 shadow-2xs">
          {/* Question Progress Bar */}
          <div>
            <div className="flex justify-between items-center text-xs text-[#8A8479] mb-2 font-medium">
              <span>문항 {currentIdx + 1} / {QUIZ_BANK.length}</span>
              <span className="text-[#4A5D4E] font-bold">{currentQ.category}</span>
            </div>
            <div className="w-full bg-[#EFEDE7] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#4A5D4E] h-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / QUIZ_BANK.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Title */}
          <div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-[#2C2C2C] leading-snug">
              {currentQ.question}
            </h3>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              const isCorrect = idx === currentQ.correct;

              let style = 'bg-[#F8F7F2] hover:bg-[#EFEDE7] border-[#E0DCD0] text-[#2C2C2C]';
              if (isAnswered) {
                if (isCorrect) {
                  style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                } else if (isSelected && !isCorrect) {
                  style = 'bg-red-50 border-red-400 text-red-900';
                }
              } else if (isSelected) {
                style = 'bg-[#4A5D4E] text-[#F8F7F2] border-[#4A5D4E] font-semibold';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-4 sm:p-5 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer ${style}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-black/5 flex items-center justify-center text-xs font-mono font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-500 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Action Bar */}
          {!isAnswered ? (
            <button
              onClick={handleSubmit}
              disabled={selectedOpt === null}
              className="self-end bg-[#4A5D4E] hover:bg-[#3D4E41] disabled:opacity-40 text-[#F8F7F2] px-8 py-3 rounded-full text-xs sm:text-sm font-bold shadow-xs transition-all cursor-pointer"
            >
              정답 확인 (Submit)
            </button>
          ) : (
            <div className="flex flex-col gap-4 p-5 rounded-2xl bg-[#EFEDE7] border border-[#E0DCD0] animate-fadeIn">
              <div>
                <p className="text-xs font-bold text-[#2C2C2C] mb-1">
                  {selectedOpt === currentQ.correct ? '🎉 정답입니다!' : '❌ 아쉽습니다! 오답입니다.'}
                </p>
                <p className="text-xs text-[#8A8479] leading-relaxed">
                  <strong>AI 해설:</strong> {currentQ.explanation}
                </p>
              </div>

              <button
                onClick={handleNext}
                className="self-end bg-[#4A5D4E] text-[#F8F7F2] hover:bg-[#3D4E41] px-6 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>{currentIdx < QUIZ_BANK.length - 1 ? '다음 문제로' : '최종 결과 보기'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Finished Summary */
        <div className="bg-white p-8 lg:p-12 rounded-[36px] border border-[#E0DCD0] flex flex-col items-center text-center gap-6 shadow-2xs animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center shadow-md">
            <Award className="w-8 h-8 text-[#C89D66]" />
          </div>

          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#4A5D4E] font-bold">
              Evaluation Completed
            </span>
            <h3 className="text-3xl font-serif font-bold text-[#2C2C2C] mt-1">
              AI 지식 진단 테스트 완료!
            </h3>
            <p className="text-sm text-[#8A8479] mt-1">
              총 {QUIZ_BANK.length}문항 중 {score / 25}문항을 맞추셨습니다.
            </p>
          </div>

          <div className="p-6 bg-[#EFEDE7] rounded-3xl border border-[#E0DCD0] w-full max-w-md">
            <p className="text-xs uppercase tracking-wider text-[#8A8479] font-bold">최종 점수</p>
            <p className="text-4xl font-serif font-bold text-[#4A5D4E] my-2">{score} / 100점</p>
            <p className="text-xs text-[#2C2C2C]">
              {score >= 75 ? '🌟 탁월한 AI 지식 역량을 보유하고 계십니다!' : '📚 추천 강좌를 통해 핵심 이론을 보충해보세요.'}
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#F8F7F2] px-8 py-3 rounded-full text-xs sm:text-sm font-bold shadow-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>테스트 다시 도전하기</span>
          </button>
        </div>
      )}
    </div>
  );
};
