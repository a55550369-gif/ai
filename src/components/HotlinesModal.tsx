import React from 'react';
import { X, PhoneCall, ExternalLink, ShieldCheck, HelpCircle } from 'lucide-react';
import { WHITELIST_SOURCES } from '../data/presetQuestions';

interface HotlinesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HotlinesModal: React.FC<HotlinesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl border border-rose-200">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-[#F43F5E] to-[#E11D48] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-lg text-white">공식 출처 & 고객상담센터 핫라인</h2>
              <p className="text-xs text-rose-100">대한민국 노동관계 법령 검증 공식 화이트리스트 도메인</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-rose-100 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notice Banner */}
        <div className="p-4 bg-amber-50 border-b border-amber-200/60 flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 leading-relaxed">
            <strong className="font-semibold block mb-0.5">임금체불·해고·개인 분쟁 관련 안내</strong>
            본 챗봇은 일반 노동법 및 온보딩 가이드를 제공합니다. 구체적 법적 분쟁이나 구제절차는 고용노동부 고객상담센터(☎1350) 또는 공인노무사의 전문 상담을 받으시기 바랍니다.
          </div>
        </div>

        {/* List of Whitelist Sources */}
        <div className="p-5 overflow-y-auto space-y-3 divide-y divide-[#FFE4E6]">
          {WHITELIST_SOURCES.map((source, idx) => (
            <div key={idx} className="pt-3 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#3A2E33] text-sm sm:text-base">{source.name}</span>
                  {source.phone && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#FFE4E6] text-[#BE123C] font-semibold text-xs border border-[#FECDD3]">
                      <PhoneCall className="w-3 h-3 text-[#E11D48]" />
                      ☎ {source.phone}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#7A676E] mt-0.5">{source.description}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {source.phone && (
                  <a
                    href={`tel:${source.phone.replace(/[^0-9]/g, '')}`}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#E11D48] hover:bg-[#BE123C] text-white transition shadow-sm"
                  >
                    <PhoneCall className="w-3 h-3" />
                    전화걸기
                  </a>
                )}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium bg-[#FFF5F7] hover:bg-[#FFE4E6] text-[#5C4D52] border border-[#FECDD3] transition"
                >
                  <span>웹사이트</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FFF5F7] border-t border-[#FECDD3] text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-2xl text-xs font-semibold bg-gradient-to-r from-[#F43F5E] to-[#E11D48] hover:from-[#E11D48] hover:to-[#BE123C] text-white transition"
          >
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
