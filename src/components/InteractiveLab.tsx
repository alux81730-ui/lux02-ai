import React, { useState, useMemo } from 'react';
import { 
  FlaskConical, 
  Layers, 
  Sparkles, 
  Terminal, 
  Cpu, 
  Play, 
  RefreshCw, 
  Sliders, 
  Check, 
  Copy, 
  TrendingDown, 
  Activity,
  ArrowRight,
  Info
} from 'lucide-react';
import { evaluateAndEnhancePrompt } from '../services/geminiService';

export const InteractiveLab: React.FC = () => {
  const [activeLabTab, setActiveLabTab] = useState<'tokenizer' | 'prompt' | 'neural'>('tokenizer');

  // 1. Tokenizer Lab State
  const [tokenText, setTokenText] = useState(
    '인공지능(Artificial Intelligence)은 대규모 데이터에서 스스로 패턴을 학습하는 혁신적인 신경망 기술입니다.'
  );

  // Simple pedagogical BPE/Subword tokenizer simulation
  const tokenAnalysis = useMemo(() => {
    const text = tokenText.trim();
    if (!text) return { tokens: [], totalTokens: 0, charCount: 0, costEstimate: 0 };

    // Pedagogical subword partitioning
    const rawWords = text.split(/(\s+|[.,!?;:()[\]{}"])/).filter(Boolean);
    const tokens: { id: number; text: string; bg: string; border: string; textCol: string; bytes: number }[] = [];
    
    const palette = [
      { bg: 'bg-[#EDF1EE]', border: 'border-[#D5DED6]', textCol: 'text-[#4A5D4E]' },
      { bg: 'bg-[#F3EFE6]', border: 'border-[#E2D9C8]', textCol: 'text-[#8C5A41]' },
      { bg: 'bg-[#EAEFF4]', border: 'border-[#CAD7E3]', textCol: 'text-[#3E5C76]' },
      { bg: 'bg-[#F5EBE6]', border: 'border-[#E6CEC3]', textCol: 'text-[#C06C52]' },
      { bg: 'bg-[#F4F1EA]', border: 'border-[#DDD7C6]', textCol: 'text-[#6E685C]' },
    ];

    let currentId = 1001;
    rawWords.forEach((word) => {
      if (word.trim().length === 0) {
        tokens.push({
          id: currentId++,
          text: '␣',
          bg: 'bg-[#EFEDE7]',
          border: 'border-[#E0DCD0]',
          textCol: 'text-[#8A8479]',
          bytes: 1
        });
      } else if (word.length > 3 && /[가-힣]/.test(word)) {
        // split Korean morphemes
        const p1 = word.slice(0, 2);
        const p2 = word.slice(2);
        const style1 = palette[currentId % palette.length];
        const style2 = palette[(currentId + 1) % palette.length];
        tokens.push({ id: currentId++, text: p1, bg: style1.bg, border: style1.border, textCol: style1.textCol, bytes: p1.length * 3 });
        tokens.push({ id: currentId++, text: '##' + p2, bg: style2.bg, border: style2.border, textCol: style2.textCol, bytes: p2.length * 3 });
      } else if (word.length > 6 && /[a-zA-Z]/.test(word)) {
        const p1 = word.slice(0, 4);
        const p2 = word.slice(4);
        const style1 = palette[currentId % palette.length];
        const style2 = palette[(currentId + 1) % palette.length];
        tokens.push({ id: currentId++, text: p1, bg: style1.bg, border: style1.border, textCol: style1.textCol, bytes: p1.length });
        tokens.push({ id: currentId++, text: '##' + p2, bg: style2.bg, border: style2.border, textCol: style2.textCol, bytes: p2.length });
      } else {
        const style = palette[currentId % palette.length];
        tokens.push({ id: currentId++, text: word, bg: style.bg, border: style.border, textCol: style.textCol, bytes: new Blob([word]).size });
      }
    });

    return {
      tokens,
      totalTokens: tokens.length,
      charCount: text.length,
      costEstimate: +(tokens.length * 0.000002).toFixed(6)
    };
  }, [tokenText]);

  // 2. Prompt Lab State
  const [promptInput, setPromptInput] = useState(
    '머신러닝과 딥러닝의 차이점을 설명해줘'
  );
  const [evaluatingPrompt, setEvaluatingPrompt] = useState(false);
  const [promptAnalysis, setPromptAnalysis] = useState<any>(null);

  const handleEnhancePrompt = async () => {
    if (!promptInput.trim() || evaluatingPrompt) return;
    setEvaluatingPrompt(true);
    try {
      const res = await evaluateAndEnhancePrompt(promptInput);
      setPromptAnalysis(res);
    } finally {
      setEvaluatingPrompt(false);
    }
  };

  const promptTemplates = [
    { label: 'Zero-Shot 기본', text: '머신러닝과 딥러닝의 차이점을 요약해줘.' },
    { label: 'Few-Shot 예시형', text: 'Q: 지도학습이란? A: 정답 레이블이 있는 데이터 학습\nQ: 비지도학습이란? A: 레이블 없이 숨겨진 패턴 군집화\nQ: 강화학습이란? A: ' },
    { label: 'Chain-of-Thought (CoT)', text: '신경망의 역전파(Backpropagation) 수학적 유도 과정을 단계별로 생각하며(Step-by-step) 설명해줘.' },
    { label: '시스템 제약형 (JSON)', text: '너는 시니어 AI 엔지니어다. 트랜스포머의 Key, Query, Value 역할을 JSON 포맷({q_role, k_role, v_role})으로만 답해줘.' }
  ];

  // 3. Neural Playground State
  const [learningRate, setLearningRate] = useState(0.01);
  const [epochs, setEpochs] = useState(50);
  const [hiddenLayers, setHiddenLayers] = useState(2);
  const [activation, setActivation] = useState<'ReLU' | 'GELU' | 'Sigmoid' | 'Tanh'>('ReLU');
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [currentLoss, setCurrentLoss] = useState(0.684);
  const [accuracy, setAccuracy] = useState(62.5);

  const startTrainingSimulation = () => {
    setIsTraining(true);
    setTrainingProgress(0);
    let step = 0;
    const interval = setInterval(() => {
      step += 5;
      setTrainingProgress(step);
      
      // Calculate realistic simulated loss convergence based on hyperparameters
      const decayFactor = activation === 'ReLU' || activation === 'GELU' ? 1.4 : 1.0;
      const lrImpact = learningRate === 0.01 ? 1.2 : (learningRate > 0.05 ? 0.7 : 1.0);
      const layerBonus = hiddenLayers * 0.08;
      
      const newLoss = +(0.684 * Math.exp(-step * 0.04 * decayFactor * lrImpact) + 0.012).toFixed(4);
      const newAcc = +Math.min(99.4, 55 + (1 - newLoss / 0.7) * 45 + layerBonus * 5).toFixed(1);
      
      setCurrentLoss(newLoss);
      setAccuracy(newAcc);

      if (step >= 100) {
        clearInterval(interval);
        setIsTraining(false);
      }
    }, 80);
  };

  return (
    <div id="interactive-lab-view" className="flex-1 p-6 lg:p-10 flex flex-col gap-8 max-w-7xl mx-auto w-full overflow-y-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E0DCD0]">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[#4A5D4E] font-bold">
            Interactive AI Research Lab
          </span>
          <h2 className="text-2xl lg:text-3xl font-serif font-bold text-[#2C2C2C] mt-1">
            실시간 AI 연구소 & 시뮬레이터
          </h2>
        </div>

        {/* Lab Switcher Tabs */}
        <div className="flex items-center gap-1.5 bg-[#EFEDE7] p-1.5 rounded-full border border-[#E0DCD0]">
          <button
            onClick={() => setActiveLabTab('tokenizer')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeLabTab === 'tokenizer'
                ? 'bg-[#4A5D4E] text-[#F8F7F2] shadow-xs'
                : 'text-[#8A8479] hover:text-[#2C2C2C]'
            }`}
          >
            🔤 토크나이저 랩 (Tokenizer)
          </button>
          <button
            onClick={() => setActiveLabTab('prompt')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeLabTab === 'prompt'
                ? 'bg-[#4A5D4E] text-[#F8F7F2] shadow-xs'
                : 'text-[#8A8479] hover:text-[#2C2C2C]'
            }`}
          >
            ✨ 프롬프트 아레나 (Prompt)
          </button>
          <button
            onClick={() => setActiveLabTab('neural')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeLabTab === 'neural'
                ? 'bg-[#4A5D4E] text-[#F8F7F2] shadow-xs'
                : 'text-[#8A8479] hover:text-[#2C2C2C]'
            }`}
          >
            🧠 신경망 플레이그라운드
          </button>
        </div>
      </div>

      {/* LAB 1: TOKENIZER SIMULATOR */}
      {activeLabTab === 'tokenizer' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div className="bg-white p-6 lg:p-8 rounded-[32px] border border-[#E0DCD0] shadow-2xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#2C2C2C]">
                  BPE (Byte-Pair Encoding) 서브워드 토큰 분할 분석기
                </h3>
                <p className="text-xs text-[#8A8479] mt-0.5">
                  입력한 문장이 거대언어모델(LLM)에 의해 어떤 토큰 ID 조각으로 쪼개지는지 실시간으로 확인하세요.
                </p>
              </div>
              <span className="text-xs bg-[#EFEDE7] text-[#4A5D4E] font-bold px-3 py-1 rounded-full">
                Subword Segmentation
              </span>
            </div>

            <textarea
              id="tokenizer-input"
              value={tokenText}
              onChange={(e) => setTokenText(e.target.value)}
              rows={3}
              placeholder="분석할 한국어 또는 영어 문장을 입력해보세요..."
              className="w-full p-4 rounded-2xl bg-[#F8F7F2] border border-[#E0DCD0] focus:border-[#4A5D4E] focus:bg-white text-xs sm:text-sm text-[#2C2C2C] outline-none transition-all resize-y leading-relaxed"
            />

            {/* Quick Preset Buttons */}
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="text-xs text-[#8A8479] py-1 font-medium">예제 문장:</span>
              <button
                onClick={() => setTokenText('자연어 처리는 컴퓨터가 인간의 언어를 이해하고 생성하게 하는 AI 분야입니다.')}
                className="text-xs bg-[#EFEDE7] hover:bg-[#E0DCD0] text-[#2C2C2C] px-3 py-1 rounded-full border border-[#E0DCD0]"
              >
                한국어 긴 문장
              </button>
              <button
                onClick={() => setTokenText('Self-Attention allows models to weigh the significance of different tokens dynamically.')}
                className="text-xs bg-[#EFEDE7] hover:bg-[#E0DCD0] text-[#2C2C2C] px-3 py-1 rounded-full border border-[#E0DCD0]"
              >
                영어 기술 문장
              </button>
              <button
                onClick={() => setTokenText('def attention(q, k, v): return softmax(q @ k.T / sqrt(d)) @ v')}
                className="text-xs bg-[#EFEDE7] hover:bg-[#E0DCD0] text-[#2C2C2C] px-3 py-1 rounded-full border border-[#E0DCD0]"
              >
                파이썬 코드 스니펫
              </button>
            </div>
          </div>

          {/* Token Visual Output */}
          <div className="bg-[#EFEDE7] p-6 lg:p-8 rounded-[32px] border border-[#E0DCD0] flex flex-col gap-6 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div>
                  <span className="text-[11px] text-[#8A8479] uppercase font-bold">총 생성 토큰 수</span>
                  <p className="text-2xl font-serif font-bold text-[#4A5D4E]">{tokenAnalysis.totalTokens} Tokens</p>
                </div>
                <div className="h-8 w-px bg-[#E0DCD0]" />
                <div>
                  <span className="text-[11px] text-[#8A8479] uppercase font-bold">글자 수 (Characters)</span>
                  <p className="text-2xl font-serif font-bold text-[#2C2C2C]">{tokenAnalysis.charCount}자</p>
                </div>
                <div className="h-8 w-px bg-[#E0DCD0]" />
                <div>
                  <span className="text-[11px] text-[#8A8479] uppercase font-bold">추정 API 비용</span>
                  <p className="text-2xl font-serif font-bold text-[#8C5A41]">${tokenAnalysis.costEstimate}</p>
                </div>
              </div>

              <span className="text-xs text-[#8A8479]">
                토큰당 평균 글자 수: {(tokenAnalysis.charCount / Math.max(1, tokenAnalysis.totalTokens)).toFixed(2)} chars
              </span>
            </div>

            {/* Visual Token Blocks */}
            <div className="bg-white p-6 rounded-2xl border border-[#E0DCD0]">
              <p className="text-xs font-bold text-[#8A8479] uppercase tracking-wider mb-3">
                토큰 단위 분할 뷰 (Token Map):
              </p>
              <div className="flex flex-wrap gap-2">
                {tokenAnalysis.tokens.map((tok) => (
                  <div
                    key={tok.id}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-medium flex items-center gap-1.5 shadow-2xs transition-transform hover:scale-105 ${tok.bg} ${tok.border} ${tok.textCol}`}
                  >
                    <span>{tok.text}</span>
                    <span className="text-[9px] opacity-60 font-sans">#{tok.id}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Insight Note */}
            <div className="bg-white/70 p-4 rounded-2xl border border-[#E0DCD0] flex items-start gap-3">
              <Info className="w-5 h-5 text-[#4A5D4E] shrink-0 mt-0.5" />
              <div className="text-xs text-[#2C2C2C] leading-relaxed">
                <strong className="text-[#4A5D4E]">토큰화 엔지니어링 인사이트:</strong> 한국어는 형태소와 조사가 결합된 교착어이므로, 일반 영문 기반 토크나이저에서는 1글자가 2~3개 이상의 토큰으로 과도하게 분할될 수 있습니다. 고품질 한국어 코퍼스로 사전학습된 SentencePiece 기반 모델을 사용하는 것이 연산 효율 및 비용 절감에 결정적입니다.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LAB 2: PROMPT ARENA & OPTIMIZER */}
      {activeLabTab === 'prompt' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          {/* Preset Templates */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#8A8479]">프롬프트 패턴 템플릿:</span>
            {promptTemplates.map((tpl, i) => (
              <button
                key={i}
                onClick={() => setPromptInput(tpl.text)}
                className="text-xs bg-white hover:bg-[#EFEDE7] text-[#2C2C2C] px-3.5 py-1.5 rounded-full border border-[#E0DCD0] font-medium transition-colors"
              >
                {tpl.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input Box */}
            <div className="bg-white p-6 lg:p-8 rounded-[32px] border border-[#E0DCD0] flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif text-lg font-bold text-[#2C2C2C]">
                    초안 프롬프트 (Draft Prompt)
                  </h3>
                  <span className="text-[10px] text-[#8A8479] uppercase font-bold">Input</span>
                </div>
                <textarea
                  id="prompt-optimizer-input"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  rows={8}
                  placeholder="최적화하고 싶은 기본 프롬프트를 작성하세요..."
                  className="w-full p-4 rounded-2xl bg-[#F8F7F2] border border-[#E0DCD0] focus:border-[#4A5D4E] focus:bg-white text-xs sm:text-sm text-[#2C2C2C] outline-none transition-all resize-y leading-relaxed font-mono"
                />
              </div>

              <button
                id="optimize-prompt-btn"
                onClick={handleEnhancePrompt}
                disabled={evaluatingPrompt || !promptInput.trim()}
                className="mt-4 w-full bg-[#4A5D4E] hover:bg-[#3D4E41] disabled:opacity-50 text-[#F8F7F2] py-3 rounded-full text-xs font-bold shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {evaluatingPrompt ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Gemini 프롬프트 최적화 분석 중...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>AI 기반 자동 프롬프트 최적화 (Optimize)</span>
                  </>
                )}
              </button>
            </div>

            {/* AI Enhanced Output Box */}
            <div className="bg-[#EFEDE7] p-6 lg:p-8 rounded-[32px] border border-[#E0DCD0] flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif text-lg font-bold text-[#2C2C2C] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#4A5D4E]" /> 최적화된 프롬프트 (Enhanced)
                  </h3>
                  {promptAnalysis && (
                    <span className="text-xs bg-[#4A5D4E] text-white px-2.5 py-0.5 rounded-full font-bold">
                      완성도 {promptAnalysis.effectiveness}%
                    </span>
                  )}
                </div>

                {promptAnalysis ? (
                  <div className="flex flex-col gap-4">
                    <div className="p-4 bg-white rounded-2xl border border-[#E0DCD0] text-xs font-mono text-[#2C2C2C] whitespace-pre-wrap max-h-64 overflow-y-auto leading-relaxed">
                      {promptAnalysis.enhancedPrompt}
                    </div>

                    <div className="bg-white/80 p-3 rounded-xl border border-[#E0DCD0]">
                      <p className="text-[11px] font-bold text-[#4A5D4E] mb-1">핵심 개선 포인트:</p>
                      <ul className="text-[11px] text-[#2C2C2C] flex flex-col gap-1">
                        {promptAnalysis.suggestions.map((s: string, idx: number) => (
                          <li key={idx}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="h-64 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-[#D7CFC0] rounded-2xl">
                    <Sparkles className="w-8 h-8 text-[#8A8479] mb-2" />
                    <p className="text-xs font-medium text-[#8A8479]">
                      왼쪽에서 프롬프트를 입력하고 최적화 버튼을 누르면<br />
                      Gemini가 역할(Role), 제약조건(Constraint), 출력양식을 완벽히 갖춘 완성형 프롬프트로 재설계해 줍니다.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LAB 3: NEURAL PLAYGROUND SIMULATOR */}
      {activeLabTab === 'neural' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Hyperparameter Controls */}
            <div className="bg-white p-6 rounded-[32px] border border-[#E0DCD0] flex flex-col gap-5 shadow-2xs">
              <h3 className="font-serif text-lg font-bold text-[#2C2C2C] flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#4A5D4E]" /> 하이퍼파라미터 설정
              </h3>

              {/* Learning Rate Slider */}
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium text-[#2C2C2C]">학습률 (Learning Rate, η)</span>
                  <span className="font-mono font-bold text-[#4A5D4E]">{learningRate}</span>
                </div>
                <input
                  type="range"
                  min="0.001"
                  max="0.1"
                  step="0.005"
                  value={learningRate}
                  onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                  className="w-full accent-[#4A5D4E] cursor-pointer"
                />
              </div>

              {/* Epochs Slider */}
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium text-[#2C2C2C]">에폭 수 (Epochs)</span>
                  <span className="font-mono font-bold text-[#4A5D4E]">{epochs}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="10"
                  value={epochs}
                  onChange={(e) => setEpochs(parseInt(e.target.value))}
                  className="w-full accent-[#4A5D4E] cursor-pointer"
                />
              </div>

              {/* Hidden Layers */}
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium text-[#2C2C2C]">은닉층 깊이 (Hidden Layers)</span>
                  <span className="font-mono font-bold text-[#4A5D4E]">{hiddenLayers} Layers</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  step="1"
                  value={hiddenLayers}
                  onChange={(e) => setHiddenLayers(parseInt(e.target.value))}
                  className="w-full accent-[#4A5D4E] cursor-pointer"
                />
              </div>

              {/* Activation Function */}
              <div>
                <label className="block text-xs font-medium text-[#2C2C2C] mb-1.5">
                  활성화 함수 (Activation Function)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['ReLU', 'GELU', 'Sigmoid', 'Tanh'] as const).map(act => (
                    <button
                      key={act}
                      onClick={() => setActivation(act)}
                      className={`py-2 px-3 rounded-xl border text-xs font-mono font-bold transition-all ${
                        activation === act
                          ? 'bg-[#4A5D4E] text-white border-[#4A5D4E]'
                          : 'bg-[#F8F7F2] text-[#2C2C2C] border-[#E0DCD0] hover:bg-[#EFEDE7]'
                      }`}
                    >
                      {act}
                    </button>
                  ))}
                </div>
              </div>

              {/* Train Button */}
              <button
                id="train-simulation-btn"
                onClick={startTrainingSimulation}
                disabled={isTraining}
                className="w-full mt-2 bg-[#4A5D4E] hover:bg-[#3D4E41] disabled:opacity-50 text-[#F8F7F2] py-3 rounded-full text-xs font-bold shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {isTraining ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>역전파 학습 연산 중 ({trainingProgress}%)...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>신경망 학습 시뮬레이션 시작</span>
                  </>
                )}
              </button>
            </div>

            {/* Right Realtime Metrics & Decision Boundary Canvas */}
            <div className="lg:col-span-2 bg-[#EFEDE7] p-6 lg:p-8 rounded-[32px] border border-[#E0DCD0] flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#2C2C2C]">
                      손실 함수(Loss Curve) 및 분류 정확도 수렴
                    </h4>
                    <p className="text-xs text-[#8A8479]">Cross-Entropy Loss Gradient Descent</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono">
                    <div className="bg-white px-3 py-1.5 rounded-xl border border-[#E0DCD0]">
                      <span className="text-[#8A8479]">Loss:</span> <strong className="text-[#C06C52]">{currentLoss}</strong>
                    </div>
                    <div className="bg-white px-3 py-1.5 rounded-xl border border-[#E0DCD0]">
                      <span className="text-[#8A8479]">Accuracy:</span> <strong className="text-[#4A5D4E]">{accuracy}%</strong>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-white h-2 rounded-full overflow-hidden mb-6 border border-[#E0DCD0]">
                  <div
                    className="bg-[#4A5D4E] h-full transition-all duration-100"
                    style={{ width: `${trainingProgress}%` }}
                  />
                </div>

                {/* Visual Architecture Representation */}
                <div className="bg-white p-6 rounded-2xl border border-[#E0DCD0] flex flex-col items-center justify-center min-h-[180px]">
                  <p className="text-[11px] uppercase tracking-wider text-[#8A8479] font-bold mb-4">
                    네트워크 아키텍처 토폴로지 ({hiddenLayers + 2} Layers)
                  </p>

                  <div className="flex items-center justify-center gap-6 sm:gap-10">
                    {/* Input */}
                    <div className="flex flex-col gap-2 items-center">
                      <div className="w-8 h-8 rounded-full bg-[#EFEDE7] border border-[#E0DCD0] flex items-center justify-center text-[10px] font-mono">x1</div>
                      <div className="w-8 h-8 rounded-full bg-[#EFEDE7] border border-[#E0DCD0] flex items-center justify-center text-[10px] font-mono">x2</div>
                      <span className="text-[9px] text-[#8A8479]">Input</span>
                    </div>

                    {/* Hidden Layers */}
                    {Array.from({ length: hiddenLayers }).map((_, lIdx) => (
                      <div key={lIdx} className="flex flex-col gap-2 items-center">
                        <div className={`w-8 h-8 rounded-full ${isTraining ? 'bg-[#4A5D4E] text-white animate-pulse' : 'bg-[#D5DED6] text-[#4A5D4E]'} flex items-center justify-center text-[10px] font-mono font-bold shadow-2xs`}>
                          h{lIdx + 1}
                        </div>
                        <div className={`w-8 h-8 rounded-full ${isTraining ? 'bg-[#4A5D4E] text-white animate-pulse' : 'bg-[#D5DED6] text-[#4A5D4E]'} flex items-center justify-center text-[10px] font-mono font-bold shadow-2xs`}>
                          h{lIdx + 2}
                        </div>
                        <span className="text-[9px] text-[#4A5D4E] font-medium">{activation}</span>
                      </div>
                    ))}

                    {/* Output */}
                    <div className="flex flex-col gap-2 items-center">
                      <div className="w-9 h-9 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center text-[10px] font-mono font-bold ring-4 ring-emerald-100 shadow-xs">
                        ŷ
                      </div>
                      <span className="text-[9px] text-[#8A8479]">Softmax</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Theory Summary */}
              <div className="mt-4 p-4 bg-white/70 rounded-2xl border border-[#E0DCD0] text-xs text-[#2C2C2C] leading-relaxed">
                <strong>학습 상태 분석:</strong> 활성화 함수 <strong>{activation}</strong>(은닉층 {hiddenLayers}개) 적용 시 비선형 결정 경계가 안정적으로 형성되어, 손실값이 <strong>{currentLoss}</strong> 수준으로 수렴하였습니다.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
