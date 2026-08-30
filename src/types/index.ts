export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  levelKr: '초급' | '중급' | '고급';
  category: 'LLM & Prompt' | 'Neural Networks' | 'AI Ethics' | 'Engineering';
  duration: string;
  lessonsCount: number;
  studentsCount: number;
  rating: number;
  icon: string;
  progress: number;
  featured?: boolean;
  color: string;
  chapters: Chapter[];
}

export interface Chapter {
  id: string;
  title: string;
  duration: string;
  summary: string;
  content: {
    overview: string;
    keyPoints: string[];
    deepDive: string;
    diagramType?: 'attention' | 'neural' | 'rag' | 'prompt' | 'token';
    interactivePrompt?: {
      instruction: string;
      initialCodeOrPrompt: string;
      expectedOutput: string;
      hint: string;
    };
    quiz: {
      question: string;
      options: string[];
      correctAnswer: number;
      explanation: string;
    };
  };
  completed?: boolean;
}

export interface TutorMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  persona?: TutorPersonaId;
  suggestedFollowUps?: string[];
  codeSnippet?: string;
  diagramConcept?: string;
}

export type TutorPersonaId = 'socrates' | 'analogy' | 'coder' | 'interviewer';

export interface TutorPersona {
  id: TutorPersonaId;
  name: string;
  role: string;
  avatar: string;
  tagline: string;
  systemPrompt: string;
  sampleQuestions: string[];
}

export interface TokenVisualization {
  text: string;
  tokens: {
    id: number;
    token: string;
    length: number;
    weight: number;
    colorClass: string;
  }[];
  totalTokens: number;
  charCount: number;
}

export interface PromptAnalysis {
  clarity: number;
  specificity: number;
  safety: number;
  effectiveness: number;
  suggestions: string[];
  enhancedPrompt: string;
  aiResponse: string;
}

export interface UserStats {
  name: string;
  email: string;
  title: string;
  completedCourses: number;
  totalStudyHours: number;
  streakDays: number;
  knowledgeTokens: number;
  accuracyRate: number;
  certificatesEarned: number;
}
