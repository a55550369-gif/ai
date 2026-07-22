import React from 'react';
import { ExternalLink, ShieldCheck, Scale, PhoneCall } from 'lucide-react';
import { WHITELIST_SOURCES } from '../data/presetQuestions';

interface RightSidebarProps {
  onOpenHotlines: () => void;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({ onOpenHotlines }) => {
  return (
    <aside className="w-64 bg-[#FFF5F7] border-l border-[#FECDD3] p-6 flex flex-col gap-6 shrink-0 h-full overflow-y-auto">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-4 h-4 text-[#E11D48]" />
          <h3 className="text-xs font-semibold text-[#8A757C] uppercase tracking-widest">
            공식 정보 출처
          </h3>
        </div>

        <div className="space-y-3">
          {WHITELIST_SOURCES.map((source, idx) => (
            <a
              key={idx}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block group p-2.5 rounded-2xl hover:bg-white transition border border-transparent hover:border-[#FECDD3] shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#3A2E33] group-hover:text-[#E11D48] transition">
                  {source.name}
                </p>
                <ExternalLink className="w-3 h-3 text-[#A08A91] group-hover:text-[#E11D48]" />
              </div>
              <p className="text-[10px] text-[#8A757C] mt-0.5 truncate">{source.url.replace('https://', '')}</p>
              {source.phone && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#E11D48] mt-1">
                  <PhoneCall className="w-2.5 h-2.5" /> ☎ {source.phone}
                </span>
              )}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-auto border-t border-[#FFE4E6] pt-5">
        <button
          onClick={onOpenHotlines}
          className="w-full text-left p-3.5 rounded-2xl bg-[#FFE4E6] hover:bg-[#FECDD3] border border-[#FECDD3] transition text-xs text-[#BE123C] mb-4 shadow-2xs"
        >
          <div className="flex items-center gap-1.5 font-semibold text-[#E11D48] mb-0.5">
            <Scale className="w-3.5 h-3.5" />
            <span>법률·노동권 전문 상담</span>
          </div>
          <span>모든 출처 및 1350 핫라인 전체보기</span>
        </button>

        <p className="text-[11px] text-[#7A676E] leading-relaxed font-sans bg-white/80 p-3 rounded-2xl border border-[#FECDD3]/60">
          "본 내용은 일반적인 노동관계 법령을 바탕으로 한 참고용 정보이며, 구체적 사례는 다를 수 있습니다."
        </p>
      </div>
    </aside>
  );
};

