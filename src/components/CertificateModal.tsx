import React, { useRef } from 'react';
import { Award, X, Download, Printer, CheckCircle, Sparkles } from 'lucide-react';
import { UserStats } from '../types';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  userStats: UserStats;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  userStats
}) => {
  const certRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-[#F8F7F2] rounded-[36px] border border-[#E0DCD0] w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col">
        {/* Modal Top Bar */}
        <div className="h-14 border-b border-[#E0DCD0] bg-[#EFEDE7] px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#4A5D4E]" />
            <span className="text-xs font-serif font-bold text-[#2C2C2C]">공식 AI 교육 수료 인증서</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#E0DCD0] flex items-center justify-center text-[#8A8479] hover:text-[#2C2C2C] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Canvas Body */}
        <div className="p-8 lg:p-12 overflow-y-auto max-h-[75vh]">
          <div 
            ref={certRef}
            className="bg-[#FFFFFF] p-8 lg:p-12 rounded-[32px] border-2 border-[#E0DCD0] relative overflow-hidden shadow-sm flex flex-col items-center text-center"
          >
            {/* Subtle Natural Tones Watermark & Borders */}
            <div className="absolute inset-2 border border-[#E0DCD0] rounded-[24px] pointer-events-none" />
            <div className="absolute top-[-20%] right-[-10%] w-[250px] h-[250px] bg-[#4A5D4E]/5 rounded-full blur-2xl pointer-events-none" />

            {/* Emblem */}
            <div className="w-16 h-16 rounded-full bg-[#4A5D4E] text-[#F8F7F2] flex items-center justify-center mb-6 shadow-md ring-8 ring-[#EFEDE7]">
              <span className="font-serif italic font-bold text-xl">AI</span>
            </div>

            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8A8479] font-bold mb-2">
              ETHOS ARTIFICIAL INTELLIGENCE RESEARCH INSTITUTE
            </span>

            <h2 className="text-3xl lg:text-4xl font-serif italic text-[#2C2C2C] mb-4 font-normal">
              Certificate of Excellence
            </h2>

            <p className="text-xs text-[#8A8479] max-w-md mb-8 leading-relaxed">
              본 인증서는 인공지능 연구소 커리큘럼의 심화 이론, 프롬프트 엔지니어링 및 트랜스포머 아키텍처 실습 과정을 성공적으로 이수하였음을 공식 증명합니다.
            </p>

            <div className="my-2 border-b border-[#E0DCD0] pb-2 w-full max-w-sm">
              <p className="text-xs text-[#8A8479] uppercase tracking-wider font-semibold">수여자 (Scholar)</p>
              <h3 className="text-2xl font-serif font-bold text-[#4A5D4E] mt-1">
                {userStats.name}
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-4 w-full max-w-md mt-6 pt-6 border-t border-[#E0DCD0]/60 text-xs">
              <div>
                <p className="text-[#8A8479]">이수 과정</p>
                <p className="font-serif font-bold text-[#2C2C2C] mt-0.5">신경망 & 프롬프트 마스터</p>
              </div>
              <div>
                <p className="text-[#8A8479]">발급 일자</p>
                <p className="font-serif font-bold text-[#2C2C2C] mt-0.5">2026. 08. 30</p>
              </div>
              <div>
                <p className="text-[#8A8479]">인증 번호</p>
                <p className="font-mono font-bold text-[#4A5D4E] mt-0.5">ETHOS-AI-9482</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="h-16 border-t border-[#E0DCD0] bg-[#EFEDE7] px-8 flex items-center justify-between shrink-0">
          <span className="text-xs text-[#8A8479]">
            ✓ 블록체인 검증 가능한 영구 인증서 토큰 포함
          </span>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="bg-white hover:bg-[#F8F7F2] text-[#2C2C2C] border border-[#E0DCD0] px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>인쇄 / PDF 저장</span>
            </button>
            <button
              onClick={onClose}
              className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#F8F7F2] px-6 py-2 rounded-full text-xs font-bold transition-all cursor-pointer shadow-2xs"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
