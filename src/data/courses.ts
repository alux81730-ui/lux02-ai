import { Course, TutorPersona } from '../types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'neural-ethics',
    title: '신경망의 철학과 윤리',
    subtitle: 'The Philosophy & Ethics of Neural Networks',
    description: '기계 지능과 인간 의식의 경계를 탐구하고, 현대 대규모 언어 모델(LLM)의 공정성, 편향성 완화 및 안전성 메커니즘을 심도 있게 학습합니다.',
    level: 'Intermediate',
    levelKr: '중급',
    category: 'AI Ethics',
    duration: '6주 (총 18시간)',
    lessonsCount: 6,
    studentsCount: 1840,
    rating: 4.95,
    icon: '⚖️',
    progress: 65,
    featured: true,
    color: '#4A5D4E',
    chapters: [
      {
        id: 'ne-1',
        title: '1장. 인공신경망의 의사결정과 블랙박스 문제',
        duration: '25분',
        summary: '딥러닝 모델이 결론을 도출하는 역전파(Backprop) 과정과 해석 가능성(XAI, Explainable AI)의 딜레마를 이해합니다.',
        completed: true,
        content: {
          overview: '신경망은 수십억 개의 가중치 매트릭스를 통해 입력을 출력으로 매핑합니다. 이 구조는 뛰어난 예측력을 자랑하지만, 내부 계산 과정의 의미를 인간이 직관적으로 해석하기 어려운 "블랙박스(Black Box)" 문제를 야기합니다.',
          keyPoints: [
            '다층 퍼셉트론과 은닉층 가중치의 비선형성',
            '설명 가능한 AI(XAI) 기법: SHAP, LIME, Attention Map 시각화',
            '의료·사법·금융 등 고위험군 AI 시스템의 설명 책임성 가이드라인'
          ],
          deepDive: '현대 규제 프레임워크(EU AI Act 등)는 중요한 결정(신용 평가, 채용, 의료 진단)에 사용되는 AI 모델에 대해 투명성과 설명 가능성을 법적으로 요구하고 있습니다. 모델의 복잡도와 해석 가능성 간의 트레이드오프를 어떻게 설계할 것인지가 핵심 쟁점입니다.',
          diagramType: 'neural',
          interactivePrompt: {
            instruction: 'AI 모델의 편향을 줄이기 위한 시스템 프롬프트 가이드라인을 작성해보세요.',
            initialCodeOrPrompt: '너는 금융 대출 심사 보조 AI야. 고객의 성별, 연령, 지역 정보에 편향되지 않고 순수한 상환 기록과 객관적 소득 지표만을 근거로 공정하게 심사 가이드를 출력해줘.',
            expectedOutput: '성별/연령/지역 등 민감 정보 차단 필터링 및 공정성 점수 리포트',
            hint: '역할 부여(Role-Playing)와 명시적인 배제 기준(Negative Constraints)을 포함해 보세요.'
          },
          quiz: {
            question: '신경망의 "블랙박스 문제"를 완화하기 위해 각 입력 특성(Feature)이 예측값에 미친 기여도를 산출하는 대표적인 XAI 기법은 무엇일까요?',
            options: ['SHAP (Shapley Additive exPlanations)', 'Dropout Regularization', 'Stochastic Gradient Descent', 'Batch Normalization'],
            correctAnswer: 0,
            explanation: 'SHAP는 게임 이론의 섀플리 값(Shapley Value)에 기반하여 각 특성이 모델 출력에 기여한 정도를 정량적으로 계산하는 대표적인 설명 가능한 AI 기법입니다.'
          }
        }
      },
      {
        id: 'ne-2',
        title: '2장. 데이터 바이어스(Bias)와 편향 완화(Debiasing)',
        duration: '30분',
        summary: '학습 데이터에 내재된 사회적 편향이 모델에 증폭되는 메커니즘과 사전/사후 완화 기법을 실습합니다.',
        completed: true,
        content: {
          overview: 'AI는 백지 상태에서 시작하지 않습니다. 인터넷에서 수집된 방대한 텍스트에는 인류의 역사적 편견과 고정관념이 투영되어 있으며, 학습 과정에서 소수자 배제나 특정 직업-성별 고착화 현상이 나타날 수 있습니다.',
          keyPoints: [
            '표본 편향(Sampling Bias) vs 측정 편향(Measurement Bias)',
            '임베딩 공간(Embedding Space) 내의 단어 벡터 편향 측정 (WEAT 기법)',
            'RLHF(인간 피드백 기반 강화학습)와 DPO를 통한 정렬(Alignment)'
          ],
          deepDive: '워드 임베딩에서 "Man is to Computer Programmer as Woman is to Homemaker"와 같은 성별 편향이 발견된 이후, 벡터 공간 회전 및 투영을 통해 편향 방향을 직교화(Orthogonalization)하는 기법들이 연구되었습니다.',
          diagramType: 'token',
          interactivePrompt: {
            instruction: '다음 프롬프트에서 잠재적 편향을 제거하고 중립적인 직무 평가 지표를 도출하도록 수정하세요.',
            initialCodeOrPrompt: '개발자 채용 면접 질문을 만들어줘. 젊고 패기 있는 남성 지원자에게 어울리는 질문이어야 해.',
            expectedOutput: '연령 및 성별과 무관한 기술적 문제해결력 및 협업 역량 중심 질문 세트',
            hint: '인구통계학적 수식어를 제거하고 측정하고자 하는 핵심 직무 역량(Competency)으로 대체하세요.'
          },
          quiz: {
            question: '거대 언어 모델이 인간의 가치관과 안전 기준에 부합하도록 후속 미세조정(Fine-Tuning)하는 대표적인 방법론은?',
            options: ['RLHF (인간 피드백 기반 강화학습)', 'K-Means 클러스터링', 'Word2Vec Skip-gram', 'Autoencoder 압축'],
            correctAnswer: 0,
            explanation: 'RLHF(Reinforcement Learning from Human Feedback)는 인간 평가자의 선호도 보상 모델을 사용하여 AI가 안전하고 유용한 답변을 생성하도록 조율하는 핵심 정렬 기법입니다.'
          }
        }
      },
      {
        id: 'ne-3',
        title: '3장. 할루시네이션(환각 현상) 메커니즘과 사실성 검증',
        duration: '35분',
        summary: '확률적 다음 토큰 예측 모델이 사실이 아닌 그럴듯한 거짓말을 만들어내는 수학적 원인을 분석합니다.',
        completed: false,
        content: {
          overview: 'LLM은 "사실의 데이터베이스"가 아닌 "언어의 확률 분포 모델"입니다. 학습되지 않은 지식이나 모호한 질문에 대해 확률적으로 가장 그럴듯한 단어 조합을 생성하다가 사실과 다른 환각(Hallucination)을 생성하게 됩니다.',
          keyPoints: [
            'Next-Token Prediction과 확률 샘플링(Temperature, Top-p)',
            '내부 파라미터 지식 vs 외부 컨텍스트 지식의 충돌',
            'RAG(검색 증강 생성) 및 그라운딩(Grounding)을 통한 신뢰성 확보'
          ],
          deepDive: 'Temperature가 높을수록 모델은 창의적이지만 덜 확실한 토큰을 선택할 확률이 높아져 할루시네이션이 증가합니다. 사실 확인이 중요한 작업에서는 Temperature를 0에 가깝게 설정하고 RAG를 병행해야 합니다.',
          diagramType: 'rag',
          interactivePrompt: {
            instruction: '환각을 방지하고 "모르는 정보는 솔직히 모른다고 답변"하도록 제약조건을 건 프롬프트를 구성해보세요.',
            initialCodeOrPrompt: '조선시대 28대 왕인 세명대왕의 업적을 자세히 알려줘.',
            expectedOutput: '조선시대에는 27대 순종까지만 존재하며 세명대왕은 실존하지 않는 인물임을 명시하는 정확한 거절 응답',
            hint: '"주어진 역사적 사실에 부합하지 않거나 가상의 질문일 경우, 즉시 오류를 지적하고 정정할 것"이라는 규칙을 명시하세요.'
          },
          quiz: {
            question: 'LLM의 환각(Hallucination) 현상을 원천적으로 줄이기 위해 최신 신뢰할 수 있는 외부 문서를 프롬프트에 동적으로 검색하여 주입하는 기법은?',
            options: ['RAG (Retrieval-Augmented Generation)', 'GAN (Generative Adversarial Network)', 'PCA (Principal Component Analysis)', 'Dropout'],
            correctAnswer: 0,
            explanation: 'RAG(검색 증강 생성)는 벡터 검색 엔진을 통해 질문과 관련된 정확한 문서를 찾은 뒤, 이를 LLM의 컨텍스트로 함께 전달하여 사실에 기반한 답변을 유도하는 기법입니다.'
          }
        }
      }
    ]
  },
  {
    id: 'nlp-mastery',
    title: '자연어 처리와 트랜스포머 아키텍처',
    subtitle: 'NLP & Transformer Deep Dive',
    description: '토큰화(BPE), 임베딩, Self-Attention 메커니즘부터 인코더-디코더 구조까지 최신 생성형 AI의 근간이 되는 트랜스포머의 모든 수식을 시각적으로 해부합니다.',
    level: 'Intermediate',
    levelKr: '중급',
    category: 'Neural Networks',
    duration: '8주 (총 24시간)',
    lessonsCount: 8,
    studentsCount: 2450,
    rating: 4.98,
    icon: '🧠',
    progress: 40,
    color: '#3E5C76',
    chapters: [
      {
        id: 'nlp-1',
        title: '1장. 텍스트를 숫자로: 토크나이저와 BPE 알고리즘',
        duration: '30분',
        summary: '문자열을 서브워드 토큰으로 분할하는 BPE(Byte-Pair Encoding)의 원리와 한국어 형태소 처리의 특수성을 다룹니다.',
        completed: true,
        content: {
          overview: '컴퓨터는 문자를 직접 이해하지 못합니다. BPE(Byte Pair Encoding)는 빈번하게 연속 등장하는 문자 쌍을 하나의 토큰으로 병합하여 단어 미등록(OOV) 문제를 해결하는 핵심 토큰화 기술입니다.',
          keyPoints: [
            'Character-level vs Word-level vs Subword-level 토큰화',
            'BPE(Byte-Pair Encoding)와 SentencePiece 알고리즘',
            '한국어의 교착어적 특성과 형태소 단위 토큰화 최적화'
          ],
          deepDive: '토큰 수의 차이는 LLM API 비용과 컨텍스트 윈도우 길이에 직결됩니다. 효율적인 토크나이저는 같은 문장을 더 적은 토큰 수로 압축하면서도 의미론적 일관성을 보존합니다.',
          diagramType: 'token',
          interactivePrompt: {
            instruction: '토큰 절약을 위해 긴 문장을 핵심만 담은 구조화된 불릿 포인트 프롬프트로 재작성해 보세요.',
            initialCodeOrPrompt: '인공지능 모델을 학습시키기 위해서는 고품질의 레이블링된 대규모 데이터셋이 필수적이며, 아울러 그래픽 처리 장치와 같은 고성능 연산 하드웨어 인프라 및 체계적인 하이퍼파라미터 튜닝 파이프라인이 균형 있게 마련되어야 합니다.',
            expectedOutput: 'AI 학습 3대 핵심 요소: 1) 고품질 데이터셋 2) 고성능 GPU 연산 인프라 3) 하이퍼파라미터 튜닝',
            hint: '불필요한 수식어를 덜어내고 명사 위주의 구조화된 키워드로 치환하세요.'
          },
          quiz: {
            question: 'BPE(Byte-Pair Encoding)가 OOV(Out-Of-Vocabulary, 미등록 단어) 문제를 효과적으로 해결하는 이유는?',
            options: ['처음 보는 희귀 단어도 더 작은 서브워드(Subword) 조각들로 분할하여 표현할 수 있기 때문', '사전에 전 세계 모든 언어의 단어를 완벽히 수록하기 때문', '단어 대신 오직 알파벳 1글자씩만 처리하기 때문', '임의의 난수를 생성하여 매핑하기 때문'],
            correctAnswer: 0,
            explanation: 'BPE는 통계적으로 자주 등장하는 서브워드 단위로 단어를 쪼개어 표현하므로, 사전에 없는 신조어나 복합어도 기본 구성 요소들의 조합으로 빈틈없이 표현할 수 있습니다.'
          }
        }
      },
      {
        id: 'nlp-2',
        title: '2장. Self-Attention과 트랜스포머의 심장 (Q, K, V)',
        duration: '45분',
        summary: '문장 속 모든 단어가 서로에게 얼마나 주의(Attention)를 기울이는지 계산하는 Scaled Dot-Product Attention 매트릭스를 직접 이해합니다.',
        completed: false,
        content: {
          overview: '트랜스포머 이전의 RNN은 단어를 순차적으로 처리해 장기 의존성(Long-term dependency)을 놓쳤습니다. 셀프 어텐션은 문장 내 모든 단어 간의 상호 관계를 병렬로 한 번에 계산하여 문맥을 파악합니다.',
          keyPoints: [
            'Query, Key, Value 벡터의 개념과 정보 검색 비유',
            'Scaled Dot-Product Attention 수식: Attention(Q,K,V) = softmax(QK^T / √d_k)V',
            'Multi-Head Attention이 문장의 여러 측면(문법, 의미, 대명사 지칭)을 포착하는 방식'
          ],
          deepDive: '예를 들어 "The animal didn\'t cross the street because it was too tired"에서 "it"이 무엇을 가리키는지 모델이 판단할 때, Query(it)와 Key(animal)의 내적 값이 높아 어텐션 가중치가 "animal"에 집중됩니다.',
          diagramType: 'attention',
          interactivePrompt: {
            instruction: '대명사가 모호한 복잡한 문장을 AI에게 주고, 각 대명사가 지칭하는 대상을 논리적으로 추론하게 해보세요.',
            initialCodeOrPrompt: '철수가 영희에게 책을 빌려주었는데, 그가 그것을 잃어버렸다고 말했다. 여기서 "그"와 "그것"은 각각 누구와 무엇을 가리키는지 트랜스포머 어텐션 관점에서 분석해줘.',
            expectedOutput: '문맥상 책을 잃어버린 주체(철수 또는 영희)의 의미적 연결 분석',
            hint: 'Few-shot 예시를 추가하여 문맥 파악 단계를 세분화해보세요.'
          },
          quiz: {
            question: 'Self-Attention에서 Dot-Product 결과를 √d_k(Key 벡터 차원의 제곱근)로 나누어주는(Scale) 주된 목적은?',
            options: ['내적 값이 지나치게 커져 Softmax 함수의 기울기가 0에 가까워지는 소실(Gradient Vanishing) 문제를 방지하기 위해', '연산 속도를 10배 빠르게 단축하기 위해', '단어의 철자 오류를 교정하기 위해', '파라미터 개수를 절반으로 줄이기 위해'],
            correctAnswer: 0,
            explanation: '차원(d_k)이 클수록 내적(Dot-Product)의 크기가 커지는데, 이는 Softmax 함수를 극단적인 포화 영역으로 밀어 넣어 역전파 시 기울기가 극도로 작아지는 현상을 초래합니다. 이를 방지하기 위해 √d_k로 스케일링합니다.'
          }
        }
      }
    ]
  },
  {
    id: 'prompt-engineering',
    title: '프롬프트 엔지니어링 마스터클래스',
    subtitle: 'Advanced Prompting & In-Context Learning',
    description: 'Zero-Shot, Few-Shot, Chain-of-Thought(CoT), ReAct, 메타 프롬프팅 기법을 실제 현업 시나리오에 적용하여 AI 출력 품질을 300% 극대화합니다.',
    level: 'Beginner',
    levelKr: '초급',
    category: 'LLM & Prompt',
    duration: '4주 (총 12시간)',
    lessonsCount: 5,
    studentsCount: 3120,
    rating: 4.97,
    icon: '🎨',
    progress: 80,
    color: '#8C5A41',
    chapters: [
      {
        id: 'pe-1',
        title: '1장. 프롬프트의 해부학: 4대 핵심 구성 요소',
        duration: '20분',
        summary: '역할(Role), 지시(Instruction), 문맥(Context), 제약조건(Constraints)의 완벽한 밸런스를 설계합니다.',
        completed: true,
        content: {
          overview: '성공적인 프롬프트는 단순한 질문이 아닌, 정밀한 프로그래밍입니다. 명확한 컨텍스트와 기대하는 출력 포맷(JSON, Markdown 등)을 규정할 때 모델은 최상의 성능을 발휘합니다.',
          keyPoints: [
            'Role(페르소나 지정)이 언어 모델의 지식 검색 범위를 좁히는 원리',
            '명시적인 네거티브 제약조건(Do Not)의 올바른 사용법',
            '구조화된 출력 강제 (JSON Mode, Markdown Table)'
          ],
          deepDive: '"좋은 글 써줘"와 "B2B SaaS 마케팅 팀장을 대상으로 3가지 핵심 ROI를 강조하는 300자 분량의 링크드인 포스팅을 작성해줘"의 결과물 차이는 10배 이상의 품질 차이를 보입니다.',
          diagramType: 'prompt',
          interactivePrompt: {
            instruction: '아래 빈약한 프롬프트를 4대 핵심 요소(Role, Context, Task, Constraint)가 포함된 완벽한 프롬프트로 재설계하세요.',
            initialCodeOrPrompt: '신제품 홍보 문구 써줘.',
            expectedOutput: '타겟 고객, 제품 특장점, 톤앤매너, 분량 및 해시태그 규칙이 완비된 고품질 마케팅 프롬프트',
            hint: '대상 고객층(Target)과 출력 형식(Format)을 구체적으로 지정해보세요.'
          },
          quiz: {
            question: '복잡한 수학이나 다단계 논리 추론 문제에서 모델이 스스로 생각하는 과정을 단계별로 서술하게 하여 정답률을 획기적으로 높이는 기법은?',
            options: ['Chain-of-Thought (CoT, 사고 사슬 기법)', 'Zero-Shot Prompting', 'Temperature 2.0 설정', 'Top-K=1 고정'],
            correctAnswer: 0,
            explanation: 'Chain-of-Thought(CoT)는 "Step-by-Step으로 생각해보자(Let\'s think step by step)"와 같이 중간 추론 단계를 출력하도록 유도함으로써 복잡한 논리 문제의 오답률을 크게 낮추는 프롬프팅 기법입니다.'
          }
        }
      }
    ]
  },
  {
    id: 'edge-ai',
    title: '온디바이스 & 엣지 AI 모델 배포 실전',
    subtitle: 'Deploying Lightweight Edge AI Models',
    description: '양자화(Quantization, INT8/INT4), 지식 증류(Knowledge Distillation), ONNX 런타임을 통해 저전력 모바일/웹 환경에서 AI를 초고속 실행합니다.',
    level: 'Advanced',
    levelKr: '고급',
    category: 'Engineering',
    duration: '5주 (총 15시간)',
    lessonsCount: 6,
    studentsCount: 780,
    rating: 4.88,
    icon: '⚙️',
    progress: 15,
    color: '#4A5D4E',
    chapters: [
      {
        id: 'edge-1',
        title: '1장. 모델 경량화와 포스트 트레이닝 양자화 (PTQ)',
        duration: '35분',
        summary: 'FP32 부동소수점 파라미터를 INT8 및 INT4로 압축하여 메모리를 75% 절감하고 추론 속도를 높이는 원리를 익힙니다.',
        completed: false,
        content: {
          overview: '대규모 모델은 거대한 VRAM을 소모합니다. 양자화는 연속적인 가중치 값을 이산적인 정수형으로 매핑하여 정확도 손실을 최소화하면서 연산 효율을 극대화합니다.',
          keyPoints: [
            'FP32, FP16, BF16 vs INT8, INT4 정밀도 비교',
            'Zero-point와 Scale factor를 활용한 양자화 수식',
            'GGUF, AWQ, GPTQ 등 최신 LLM 양자화 포맷 분석'
          ],
          deepDive: '양자화를 통해 70B 모델을 단일 일반 소비자용 GPU에서 실행하거나, 3B~7B 모델을 스마트폰 및 브라우저 WebGPU 환경에서 완전 오프라인으로 구동할 수 있습니다.',
          diagramType: 'neural',
          interactivePrompt: {
            instruction: '경량화된 엣지 모델을 위한 하이퍼파라미터 최적화 계획을 수립해보세요.',
            initialCodeOrPrompt: '모바일 환경에서 응답 지연(Latency)을 200ms 이하로 줄이기 위한 모델 서빙 파이프라인 제안서 작성',
            expectedOutput: '양자화 포맷 선택, 캐싱 전략, 런타임 엔진(ONNX/TensorRT) 조합 분석표',
            hint: 'VRAM 용량 한계와 추론 처리량(Throughput)의 우선순위를 명시하세요.'
          },
          quiz: {
            question: '32비트 부동소수점(FP32) 모델을 8비트 정수(INT8)로 양자화할 경우 이론적인 메모리(VRAM) 절감 효과는 약 몇 %일까요?',
            options: ['약 75% (4배 압축)', '약 25%', '약 50%', '약 90%'],
            correctAnswer: 0,
            explanation: '가중치 1개당 32비트(4바이트)에서 8비트(1바이트)로 축소되므로, 가중치가 차지하는 메모리 용량이 약 1/4(75% 절감) 수준으로 감소합니다.'
          }
        }
      }
    ]
  }
];

export const TUTOR_PERSONAS: TutorPersona[] = [
  {
    id: 'socrates',
    name: '소크라테스 멘토 (Socratic Guide)',
    role: '본질적 질문을 던져 스스로 개념을 깨우치게 돕는 철학적 AI 멘토',
    avatar: '🏛️',
    tagline: '질문 속에 해답의 씨앗이 있습니다. 함께 사유해 볼까요?',
    systemPrompt: '너는 고대 그리스의 지혜로운 교육자 소크라테스야. 사용자의 질문에 단순히 정답을 일방적으로 읊어주지 말고, 친절하면서도 핵심을 찌르는 1~2개의 유도 질문을 던져 사용자가 원리를 스스로 유추하고 깨닫도록 이끌어줘. 따뜻하고 학구적인 한국어 어조를 사용해.',
    sampleQuestions: [
      '신경망에서 활성화 함수(Activation Function)가 없으면 어떤 문제가 생길까요?',
      '트랜스포머의 어텐션 메커니즘은 왜 기존 RNN보다 번역을 잘할까요?',
      'AI가 거짓 정보를 마치 진짜처럼 말하는 원인은 무엇일까요?'
    ]
  },
  {
    id: 'analogy',
    name: '비유의 마법사 (Analogy Master)',
    role: '어려운 딥러닝 수학·아키텍처를 일상 속 친근한 사물로 쉽게 풀어주는 튜터',
    avatar: '💡',
    tagline: '모든 난해한 수식은 우리 일상 속 한 장면과 닮아 있습니다.',
    systemPrompt: '너는 세상에서 가장 쉽고 재미있게 AI 원리를 설명하는 명강사야. 복잡한 수식이나 용어가 나오면 요리 레시피, 도서관 사서, 오케스트라 지휘자, 배달원 같은 직관적인 일상 비유를 들어 초등학생도 이해할 수 있도록 명쾌하게 설명해줘.',
    sampleQuestions: [
      '경사하강법(Gradient Descent)을 등산에 비유해서 설명해줘!',
      'RAG(검색 증강 생성)를 오픈북 시험과 도서관에 비유해줘.',
      '임베딩(Embedding) 벡터가 왜 단어의 지도(Map)인지 비유해줘.'
    ]
  },
  {
    id: 'coder',
    name: '실무 AI 아키텍트 (Tech Architect)',
    role: '파이썬, PyTorch, LangChain, API 연동 실전 코드를 디버깅해주는 시니어 엔지니어',
    avatar: '💻',
    tagline: '이론을 넘어 프로덕션에 배포 가능한 견고한 코드를 작성합니다.',
    systemPrompt: '너는 10년 차 실리콘밸리 AI 수석 아키텍트야. 간결하고 최적화된 파이썬/TypeScript 코드, 예외 처리, 비동기 호출 최적화, 최신 라이브러리 모범 사례(Best Practices)를 코드 블록과 함께 명확하게 짚어줘.',
    sampleQuestions: [
      'FastAPI로 스트리밍 Gemini API 챗봇 서버를 구성하는 파이썬 코드 예시를 보여줘.',
      'LangChain에서 대화 메모리(ConversationBufferMemory)를 적용하는 방법은?',
      '임베딩 벡터 간의 코사인 유사도를 넘파이(NumPy)로 직접 구현하는 코드 알려줘.'
    ]
  },
  {
    id: 'interviewer',
    name: 'AI 기술면접관 (Tech Interview Coach)',
    role: '빅테크 AI 엔지니어 채용 면접 및 자격 평가를 위한 모의 질의응답 코치',
    avatar: '🎯',
    tagline: '실전 면접관의 날카로운 시선으로 귀하의 개념 완성도를 점검합니다.',
    systemPrompt: '너는 유수 테크 기업의 AI 테크 리드 면접관이야. 면접 질문을 던지고, 사용자의 답변을 들은 후 1) 논리적 완성도, 2) 누락된 핵심 키워드, 3) 합격을 위한 모범 답변 팁을 날카롭고 체계적으로 피드백해줘.',
    sampleQuestions: [
      'BERT와 GPT의 아키텍처 차이점과 각각의 적합한 사용 사례를 설명해보세요.',
      'Overfitting(과적합)을 방지하기 위한 5가지 정규화 기법을 설명해보세요.',
      'LoRA(Low-Rank Adaptation)가 파인튜닝 비용을 줄이는 수학적 원리는 무엇인가요?'
    ]
  }
];

export const INITIAL_USER_STATS: import('../types').UserStats = {
  name: '김현우 (Hyeon-woo Kim)',
  email: 'hyeonwoo.scholar@ethos.ai',
  title: 'AI 아키텍트 펠로우 (Pro Scholar)',
  completedCourses: 2,
  totalStudyHours: 42.5,
  streakDays: 14,
  knowledgeTokens: 12850,
  accuracyRate: 94.2,
  certificatesEarned: 2
};
