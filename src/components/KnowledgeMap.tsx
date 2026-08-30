import React, { useState } from 'react';
import { Network, CheckCircle2, Lock, Sparkles, BookOpen, Layers, ArrowRight } from 'lucide-react';

interface KnowledgeNode {
  id: string;
  name: string;
  category: 'Foundation' | 'Architecture' | 'Prompting' | 'Ethics' | 'Deployment';
  status: 'mastered' | 'in-progress' | 'locked';
  description: string;
  connectedTo: string[];
}

const KNOWLEDGE_NODES: KnowledgeNode[] = [
  { id: 'math', name: '선형대수 & 미적분', category: 'Foundation', status: 'mastered', description: '행렬 곱, 편미분, 연쇄 법칙(Chain Rule)', connectedTo: ['perceptron', 'backprop'] },
  { id: 'perceptron', name: '퍼셉트론 & 신경망', category: 'Foundation', status: 'mastered', description: '가중치, 바이어스, 활성화 함수(ReLU)', connectedTo: ['backprop', 'embeddings'] },
  { id: 'backprop', name: '역전파 & 경사하강법', category: 'Foundation', status: 'mastered', description: 'Gradient Descent, Adam 옵티마이저', connectedTo: ['transformer'] },
  { id: 'embeddings', name: '워드 임베딩 & BPE', category: 'Architecture', status: 'mastered', description: 'Word2Vec, SentencePiece, 서브워드 토큰', connectedTo: ['attention', 'rag'] },
  { id: 'attention', name: 'Self-Attention 메커니즘', category: 'Architecture', status: 'in-progress', description: 'Query, Key, Value 내적 및 Scaled Softmax', connectedTo: ['transformer'] },
  { id: 'transformer', name: '트랜스포머 아키텍처', category: 'Architecture', status: 'in-progress', description: '인코더-디코더, Multi-Head Attention', connectedTo: ['prompt', 'llm-safety'] },
  { id: 'prompt', name: '프롬프트 엔지니어링', category: 'Prompting', status: 'mastered', description: 'Few-Shot, Chain-of-Thought, ReAct 패턴', connectedTo: ['rag', 'agents'] },
  { id: 'rag', name: 'RAG & 벡터 데이터베이스', category: 'Architecture', status: 'in-progress', description: '코사인 유사도 검색, 지식 그라운딩', connectedTo: ['agents'] },
  { id: 'llm-safety', name: 'AI 윤리 & 편향 완화', category: 'Ethics', status: 'in-progress', description: 'RLHF, DPO 정렬, 할루시네이션 방지', connectedTo: ['agents'] },
  { id: 'quantization', name: '모델 경량화 & 양자화', category: 'Deployment', status: 'locked', description: 'INT8/INT4 양자화, ONNX 런타임 최적화', connectedTo: [] },
  { id: 'agents', name: '자율형 AI 에이전트', category: 'Deployment', status: 'locked', description: '도구 호출(Function Calling), 멀티에이전트', connectedTo: [] }
];

export const KnowledgeMap: React.FC<{ onSelectTopic: (topicName: string) => void }> = ({ onSelectTopic }) => {
  const [selectedNode, setSelectedNode] = useState<KnowledgeNode>(KNOWLEDGE_NODES[4]);

  return (
    <div id="knowledge-map-view" className="flex-1 p-6 lg:p-10 flex flex-col gap-8 max-w-7xl mx-auto w-full overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E0DCD0]">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[#4A5D4E] font-bold">
            Interactive AI Knowledge Map
          </span>
          <h2 className="text-2xl lg:text-3xl font-serif font-bold text-[#2C2C2C] mt-1">
            AI 지식 토폴로지 & 마스터리 맵
          </h2>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#4A5D4E]" />
            <span className="text-[#2C2C2C] font-medium">마스터 완료 (5개)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#C89D66]" />
            <span className="text-[#2C2C2C] font-medium">학습 진행 중 (4개)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#D7CFC0]" />
            <span className="text-[#8A8479]">잠금 상태 (2개)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Knowledge Tree Canvas Area */}
        <div className="lg:col-span-2 bg-[#EFEDE7] p-6 lg:p-8 rounded-[36px] border border-[#E0DCD0] flex flex-col justify-between shadow-2xs">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#8A8479] font-bold mb-4">
              AI 핵심 개념 연결망 (Concept Hierarchy)
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {KNOWLEDGE_NODES.map(node => {
                const isSelected = selectedNode.id === node.id;
                let statusBg = 'bg-white text-[#2C2C2C] border-[#E0DCD0]';
                if (node.status === 'mastered') {
                  statusBg = isSelected 
                    ? 'bg-[#4A5D4E] text-[#F8F7F2] border-[#4A5D4E]' 
                    : 'bg-white hover:bg-[#F3EFE6] border-[#D5DED6] text-[#4A5D4E]';
                } else if (node.status === 'in-progress') {
                  statusBg = isSelected
                    ? 'bg-[#C89D66] text-white border-[#C89D66]'
                    : 'bg-white hover:bg-[#FDF9F3] border-[#E2D9C8] text-[#8C5A41]';
                } else {
                  statusBg = 'bg-[#F4F1EA]/80 border-[#E0DCD0] text-[#AAA499] opacity-75';
                }

                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer shadow-2xs ${statusBg} ${
                      isSelected ? 'ring-2 ring-offset-2 ring-[#4A5D4E]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">
                        {node.category}
                      </span>
                      {node.status === 'mastered' && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {node.status === 'in-progress' && <Sparkles className="w-3.5 h-3.5 animate-pulse" />}
                      {node.status === 'locked' && <Lock className="w-3.5 h-3.5" />}
                    </div>
                    <p className="font-serif font-bold text-xs sm:text-sm leading-snug">
                      {node.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[11px] text-[#8A8479] mt-6 italic">
            💡 카드를 클릭하면 상세 개념 설명과 상호 연결된 선행/후행 학습 노드를 탐색할 수 있습니다.
          </p>
        </div>

        {/* Selected Node Inspector */}
        <div className="bg-white p-6 lg:p-8 rounded-[36px] border border-[#E0DCD0] flex flex-col justify-between shadow-2xs">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] uppercase tracking-widest bg-[#EFEDE7] text-[#4A5D4E] font-bold px-3 py-1 rounded-full">
                {selectedNode.category}
              </span>
              <span className={`text-xs font-bold ${
                selectedNode.status === 'mastered' ? 'text-[#4A5D4E]' : selectedNode.status === 'in-progress' ? 'text-[#C89D66]' : 'text-[#8A8479]'
              }`}>
                {selectedNode.status === 'mastered' ? '✓ 마스터 완료' : selectedNode.status === 'in-progress' ? '● 학습 진행 중' : '🔒 잠금 상태'}
              </span>
            </div>

            <h3 className="text-xl font-serif font-bold text-[#2C2C2C] mt-2 mb-3">
              {selectedNode.name}
            </h3>

            <p className="text-xs text-[#8A8479] leading-relaxed mb-6">
              {selectedNode.description}
            </p>

            <div className="bg-[#EFEDE7] p-4 rounded-2xl border border-[#E0DCD0] mb-4">
              <p className="text-[11px] font-bold text-[#4A5D4E] uppercase tracking-wider mb-2">
                연결된 심화 노드 (Connected Nodes)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.connectedTo.length > 0 ? (
                  selectedNode.connectedTo.map(cId => {
                    const target = KNOWLEDGE_NODES.find(n => n.id === cId);
                    return (
                      <span key={cId} className="bg-white text-[#2C2C2C] px-2.5 py-1 rounded-xl text-xs font-medium border border-[#E0DCD0]">
                        ➔ {target ? target.name : cId}
                      </span>
                    );
                  })
                ) : (
                  <span className="text-xs text-[#8A8479]">최종 단계 지식 노드입니다.</span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTopic(selectedNode.name)}
            className="w-full bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#F8F7F2] py-3 rounded-full text-xs font-bold shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>이 주제로 AI 튜터와 대화하기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
