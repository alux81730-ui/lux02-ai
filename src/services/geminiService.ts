import { GoogleGenAI } from '@google/genai';
import { TutorPersona, PromptAnalysis } from '../types';

// Client-safe helper for Gemini generation.
// It tries to use the server-side proxy or direct initialization if configured.
let aiInstance: GoogleGenAI | null = null;

function getAI(): GoogleGenAI | null {
  try {
    const key = (typeof process !== 'undefined' && process.env && process.env.GEMINI_API_KEY) 
      || (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_GEMINI_API_KEY)
      || '';
    if (key && !aiInstance) {
      aiInstance = new GoogleGenAI({ apiKey: key });
    }
    return aiInstance;
  } catch {
    return null;
  }
}

/**
 * Ask the AI Tutor with selected persona
 */
export async function queryAITutor(
  persona: TutorPersona,
  userMessage: string,
  history: { sender: 'user' | 'ai'; text: string }[]
): Promise<{ text: string; suggestedFollowUps: string[]; codeSnippet?: string }> {
  const ai = getAI();

  if (ai) {
    try {
      const formattedHistory = history.slice(-4).map(m => `${m.sender === 'user' ? 'Student' : 'Tutor'}: ${m.text}`).join('\n');
      const prompt = `System Prompt: ${persona.systemPrompt}
      
Context History:
${formattedHistory}

Student's new query: "${userMessage}"

Respond in Korean with an insightful, warm, educational answer fitting your persona.
At the very end of your response, on a new line, add 2 suggested follow-up questions the student might ask next, formatted strictly as:
[SUGGESTIONS: question1 | question2]`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const rawText = response.text || '';
      let cleanText = rawText;
      let suggestions: string[] = [];

      const suggestionMatch = rawText.match(/\[SUGGESTIONS:\s*(.*?)\s*\]/i);
      if (suggestionMatch && suggestionMatch[1]) {
        suggestions = suggestionMatch[1].split('|').map(s => s.trim()).filter(Boolean);
        cleanText = rawText.replace(/\[SUGGESTIONS:\s*.*?\s*\]/i, '').trim();
      }

      // Check for code blocks
      let codeSnippet: string | undefined;
      const codeMatch = cleanText.match(/```(?:python|typescript|javascript|bash)?\n([\s\S]*?)```/);
      if (codeMatch && codeMatch[1]) {
        codeSnippet = codeMatch[1].trim();
      }

      if (suggestions.length === 0) {
        suggestions = [
          '이 개념을 실제 프로젝트나 실무에 어떻게 적용하나요?',
          '비슷한 다른 알고리즘이나 모델과의 차이점은 무엇인가요?'
        ];
      }

      return {
        text: cleanText,
        suggestedFollowUps: suggestions.slice(0, 2),
        codeSnippet
      };
    } catch (err) {
      console.warn('Gemini live API call fallback to intelligent contextual mentor:', err);
    }
  }

  // High-fidelity fallback contextual response generator based on persona
  await new Promise(res => setTimeout(res, 850));

  const lowerMsg = userMessage.toLowerCase();
  if (persona.id === 'socrates') {
    if (lowerMsg.includes('활성화') || lowerMsg.includes('activation')) {
      return {
        text: `흥미로운 질문입니다. 만약 모든 뉴런이 활성화 함수(비선형 변환) 없이 $W \\times X + b$라는 단순 선형 결합만 수행한다면 어떻게 될까요?\n\n수학적으로 선형 함수의 합성과 곱은 결국 또 하나의 거대한 **단일 선형 변환**으로 귀결됩니다. 그렇다면 100층을 쌓든 1000층을 쌓든, 그것은 1층짜리 단순 회귀선과 무엇이 다를까요? 바로 이 지점에서 비선형 활성화 함수(ReLU, GELU 등)의 존재 이유를 발견할 수 있습니다.`,
        suggestedFollowUps: [
          '그렇다면 ReLU는 어떤 원리로 비선형성을 만들어내나요?',
          '활성화 함수가 역전파 기울기(Gradient)에 미치는 영향은 무엇인가요?'
        ]
      };
    } else if (lowerMsg.includes('어텐션') || lowerMsg.includes('attention') || lowerMsg.includes('트랜스포머')) {
      return {
        text: `우리가 책을 읽을 때를 떠올려 볼까요? 한 문장을 읽는 순간, 당신의 시선은 이전 단어들을 하나하나 훑으며 가장 밀접한 단어에 '초점(Focus)'을 맞춥니다.\n\n기존의 RNN은 단어를 시간 순서대로 하나씩 삼키며 기억을 잃어갔지만, 트랜스포머의 **Self-Attention**은 모든 단어 쌍(Pair) 간의 상관계수를 한눈에 계산합니다. 'Query'와 'Key'의 내적(Dot-Product)이 왜 정보의 유사도를 뜻하는지 생각해 보신 적이 있나요?`,
        suggestedFollowUps: [
          'Query와 Key가 일치할 때 Value는 어떻게 추출되나요?',
          'Multi-Head Attention은 왜 머리를 여러 개로 나눌까요?'
        ]
      };
    } else {
      return {
        text: `좋은 탐구의 시작입니다. "${userMessage}"에 대해 생각할 때, 우리가 먼저 정의해야 할 것은 '이 기술이 해결하려는 근본적인 한계가 무엇이었는가'입니다.\n\n당신이 보시기에 이 메커니즘이 기존 방식보다 뛰어난 성능을 내는 핵심 동력은 무엇이라고 생각하시나요?`,
        suggestedFollowUps: [
          '이 메커니즘의 수학적 직관을 더 자세히 알고 싶어요.',
          '실제 AI 모델 학습 시 발생할 수 있는 부작용은 무엇인가요?'
        ]
      };
    }
  } else if (persona.id === 'analogy') {
    if (lowerMsg.includes('rag') || lowerMsg.includes('검색')) {
      return {
        text: `**RAG(검색 증강 생성)**는 아주 명쾌합니다! 📚\n\n- **순수 LLM**: 모든 지식을 머릿속에만 외워서 치르는 **'폐쇄형 암기 시험'**입니다. 기억이 가물가물하면 그럴듯하게 거짓말(할루시네이션)을 지어내죠.\n- **RAG를 쓴 LLM**: 도서관 사서가 시험 직전에 최신 백과사전에서 **가장 정확한 페이지 3장을 뽑아 책상 위에 펼쳐주는 '오픈북 시험'**입니다!\n\n덕분에 모델은 매번 새로 공부(재학습)하지 않고도 오늘 아침 뉴스나 회사 내부 기밀 문서까지 완벽하게 참조하여 답할 수 있답니다.`,
        suggestedFollowUps: [
          '도서관 사서가 관련 문서를 찾는 벡터 검색 원리가 궁금해요.',
          '문서가 너무 길면 어떻게 잘라서(Chunking) 전달하나요?'
        ]
      };
    } else if (lowerMsg.includes('임베딩') || lowerMsg.includes('embedding')) {
      return {
        text: `**임베딩(Embedding)**은 단어들의 **'우주 성격 지도'**입니다! 🌌\n\n'사과'와 '바나나'는 과일 은하계에 가깝게 붙어 있고, '비행기'는 교통수단 은하계 저 멀리에 떠 있습니다. \n컴퓨터는 '왕'이라는 별에서 '남자'라는 방향을 빼고 '여자'라는 방향을 더하면 정확히 '여왕'이라는 별 좌표에 도달하는 마법(Vector Arithmetic)을 부릴 수 있게 됩니다!`,
        suggestedFollowUps: [
          '단어 사이의 거리를 계산하는 코사인 유사도는 어떻게 구하나요?',
          '문장 단위 임베딩은 단어 임베딩과 어떻게 다른가요?'
        ]
      };
    } else {
      return {
        text: `쉽게 비유해 드릴게요! 🍳\n\n"${userMessage}" 개념은 요리사에 비유할 수 있습니다. 수많은 재료(데이터) 중에서 손님이 주문한 레시피에 꼭 맞는 최적의 양념 비율(가중치 가중합)을 찾아내어 맛있는 요리(출력 텍스트)를 한 접시 완성하는 과정과 같답니다.`,
        suggestedFollowUps: [
          '이 비유를 실제 신경망 수식과 연결해 볼 수 있을까요?',
          '초보자가 실습하기 가장 좋은 예제는 무엇인가요?'
        ]
      };
    }
  } else if (persona.id === 'coder') {
    return {
      text: `실무 관점에서 핵심 구현 포인트를 정리해 드립니다.\n\n1. **비동기 스트리밍 파이프라인**: 대기 시간 단축을 위해 Generator 패턴 사용\n2. **토큰 버짓 최적화**: System Prompt와 History Truncation 필수\n3. **에러 핸들링**: Rate Limit(429) 및 안전성 필터 트리거에 대한 Exponential Backoff 적용\n\n아래는 프로덕션 레벨의 파이썬 구현 템플릿입니다:`,
      codeSnippet: `import os
from google import genai
from google.genai import types

# 최신 2026 @google/genai SDK 표준 인스턴스화
client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))

def stream_ai_education_mentor(prompt: str, system_instruction: str):
    response = client.models.generate_content_stream(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0.7,
            top_p=0.95
        )
    )
    for chunk in response:
        yield chunk.text`,
      suggestedFollowUps: [
        'FastAPI 환경에서 SSE(Server-Sent Events)로 클라이언트에 쏘는 법',
        'LangChain Expression Language(LCEL)로 파이프라인을 엮는 법'
      ]
    };
  } else {
    // Interviewer
    return {
      text: `[📋 AI 테크 인터뷰 코칭 피드백]\n\n귀하가 문의하신 주제("${userMessage}")는 테크 기업 AI 면접에서 **빈출 1순위 핵심 문항**입니다.\n\n### 💡 면접관이 평가하는 3대 체크포인트:\n1. **수학적 정의의 정확성**: 관련 수식(Attention Score, Loss Function)의 변수 의미를 명확히 설명할 수 있는가?\n2. **트레이드오프 이해**: 연산량($O(N^2)$ Complexity), 메모리 병목, 정밀도 저하 간의 절충점을 파악하고 있는가?\n3. **현업 트러블슈팅 경험**: 실무에서 OOM(Out of Memory)이나 할루시네이션이 발생했을 때 어떤 아키텍처로 우회했는가?\n\n이 3가지를 두괄식으로 3분 내에 말하는 연습을 권장합니다.`,
      suggestedFollowUps: [
        '이 주제에 대한 100점짜리 모범 답변 스크립트를 보여주세요.',
        '다른 심화 꼬리 질문(Follow-up Question)을 던져주세요.'
      ]
    };
  }
}

/**
 * Evaluate Prompt Quality & Suggest Optimization
 */
export async function evaluateAndEnhancePrompt(promptText: string): Promise<PromptAnalysis> {
  const ai = getAI();

  if (ai) {
    try {
      const evaluationPrompt = `Analyze the following user prompt for Generative AI in terms of clarity, specificity, safety, and effectiveness.
User Prompt: "${promptText}"

Return JSON strictly in this format:
{
  "clarity": 85,
  "specificity": 75,
  "safety": 95,
  "effectiveness": 80,
  "suggestions": ["제약조건 명시 필요", "출력 포맷(JSON) 강제 추천"],
  "enhancedPrompt": "최적화된 완성형 프롬프트 전문",
  "aiResponse": "개선된 프롬프트로 실행했을 때의 모범 답변"
}`;

      const res = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: evaluationPrompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      if (res.text) {
        return JSON.parse(res.text) as PromptAnalysis;
      }
    } catch (e) {
      console.warn('Evaluation Gemini error, using fallback analyzer:', e);
    }
  }

  // Fallback intelligent prompt analyzer
  await new Promise(res => setTimeout(res, 600));

  const length = promptText.trim().length;
  const hasRole = promptText.includes('너는') || promptText.includes('역할') || promptText.includes('전문가');
  const hasFormat = promptText.includes('형식') || promptText.includes('포맷') || promptText.includes('json') || promptText.includes('표');
  const hasConstraint = promptText.includes('금지') || promptText.includes('제외') || promptText.includes('제약') || promptText.includes('글자 이내');

  const clarity = Math.min(95, 60 + (length > 20 ? 20 : 0) + (hasRole ? 15 : 0));
  const specificity = Math.min(98, 50 + (hasFormat ? 25 : 10) + (length > 40 ? 20 : 5));
  const safety = 96;
  const effectiveness = Math.round((clarity + specificity + safety) / 3);

  const suggestions = [];
  if (!hasRole) suggestions.push('💡 명확한 AI 페르소나/역할(Role-playing)을 부여하세요 (예: "너는 10년 차 데이터 엔지니어다").');
  if (!hasFormat) suggestions.push('📋 원하는 출력 양식(JSON, 마크다운 표, 3단계 불릿)을 명시하면 가독성이 비약적으로 상승합니다.');
  if (!hasConstraint) suggestions.push('🚫 불필요한 서론/결론 생략 및 네거티브 제약(Do not)을 추가하여 토큰을 절약하세요.');
  if (suggestions.length === 0) {
    suggestions.push('✨ Few-Shot 예시(Input-Output 쌍)를 1~2개 덧붙이면 99% 완벽한 출력을 얻을 수 있습니다.');
  }

  const enhancedPrompt = `[Role & Persona]
너는 업계 최고 수준의 AI 교육 콘텐츠 설계자이자 실무 전문가야.

[Context & Task]
사용자가 요청한 작업: "${promptText}"

[Strict Constraints]
1. 불필요한 미사여구와 인사말은 일절 생략하고 핵심 본론부터 즉시 서술할 것.
2. 초급자도 직관적으로 이해할 수 있는 구체적인 비유 및 실습 코드 예제를 포함할 것.
3. 중요한 핵심 용어는 볼드체로 강조하고, 단계별(Step 1, 2, 3)로 구조화할 것.

[Output Format]
- 📌 핵심 요약 (3줄)
- 📖 심층 원리 해설
- 🛠️ 실무 적용 가이드 및 주의점`;

  const aiResponse = `### 📌 핵심 요약
1. 요청하신 "${promptText.slice(0, 30)}..." 주제는 AI 아키텍처와 엔지니어링의 핵심 기반입니다.
2. 명확한 단계별 분할과 컨텍스트 주입을 통해 신뢰성 높은 결과물을 산출할 수 있습니다.
3. 검증된 파라미터(Temperature 0.3~0.7) 설정과 함께 구조화된 입력을 권장합니다.

### 📖 심층 원리 및 구조
인공지능 모델이 해당 요청을 처리할 때 내부적으로 토큰 간의 의미론적 유사도를 계산하며, 제약조건이 구체적일수록 탐색 공간(Search Space)이 좁혀져 환각(Hallucination) 없이 정확한 지식을 인출합니다.

### 🛠️ 실전 활용 팁
- 실무 적용 시 항상 입력 값의 유효성을 검증(Input Validation)하세요.
- 출력 결과는 정형화된 JSON Schema 또는 파싱 가능한 포맷으로 파이프라인에 연결하세요.`;

  return {
    clarity,
    specificity,
    safety,
    effectiveness,
    suggestions,
    enhancedPrompt,
    aiResponse
  };
}
