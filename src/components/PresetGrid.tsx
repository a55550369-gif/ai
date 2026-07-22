import React from 'react';
import { PRESET_QUESTIONS } from '../data/presetQuestions';
import { Shirt, FileCheck, Calendar, ShieldCheck, Mail, UserCheck, MessageSquarePlus } from 'lucide-react';

interface PresetGridProps {
  onSelectQuestion: (numOrQuestion: string) => void;
  onFocusInput: () => void;
  activeCategory?: string;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Shirt,
  FileCheck,
  Calendar,
  ShieldCheck,
  Mail,
  UserCheck,
};

const CATEGORY_MAP: Record<string, string> = {
  prep: "첫 출근 준비",
  etiquette: "직장 예절·커뮤니케이션",
  contract: "근로계약·입사 행정",
  rights: "노동권·복리후생",
  adapt: "기타 회사 적응",
};

export const PresetGrid: React.FC<PresetGridProps> = ({ onSelectQuestion, onFocusInput, activeCategory = 'all' }) => {
  const targetCategoryName = CATEGORY_MAP[activeCategory];

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#FECDD3] shadow-xs my-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#E11D48] animate-pulse"></span>
          <h3 className="font-semibold text-[#3A2E33] text-base">
            {activeCategory !== 'all' && targetCategoryName
              ? `[${targetCategoryName}] 관련 FAQ`
              : '신입사원 자주 묻는 FAQ Top 6'}
          </h3>
        </div>
        <span className="text-[11px] text-[#BE123C] font-semibold bg-[#FFE4E6] px-2.5 py-1 rounded-full border border-[#FECDD3]">
          원클릭 바로 질문
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {PRESET_QUESTIONS.map((preset) => {
          const Icon = ICON_MAP[preset.iconName] || Shirt;
          const isCategoryMatched =
            activeCategory === 'all' ||
            (targetCategoryName &&
              (preset.category.includes(targetCategoryName.split('·')[0]) ||
                targetCategoryName.includes(preset.category.split('·')[0])));

          return (
            <button
              key={preset.num}
              onClick={() => onSelectQuestion(preset.question)}
              className={`group text-left p-4 rounded-2xl transition-all duration-200 flex flex-col justify-between border ${
                isCategoryMatched
                  ? 'bg-[#FFF5F7] hover:bg-white border-[#F43F5E] shadow-sm ring-1 ring-rose-200'
                  : 'bg-stone-50/60 opacity-60 hover:opacity-100 hover:bg-white border-stone-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 rounded-lg font-semibold text-xs transition-colors ${
                    isCategoryMatched
                      ? 'bg-[#E11D48] text-white'
                      : 'bg-[#FFE4E6] text-[#BE123C] group-hover:bg-[#E11D48] group-hover:text-white'
                  }`}
                >
                  {preset.num}
                </span>
                <span className="text-[10px] font-semibold text-[#8A757C] group-hover:text-[#E11D48]">
                  {preset.category}
                </span>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#3A2E33] group-hover:text-[#BE123C] leading-snug line-clamp-2">
                  {preset.question}
                </p>
                <p className="text-[11px] text-[#7A676E] mt-1 line-clamp-1">
                  {preset.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Option 7 Banner */}
      <div className="mt-4 pt-3.5 border-t border-[#FFE4E6] flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-xs text-[#5C4D52] font-medium">
          <span className="font-semibold text-[#BE123C] px-2 py-0.5 rounded-md bg-[#FFE4E6] border border-[#FECDD3]">
            7번
          </span>
          <span>그 외 궁금한 직장 생활 질문을 직접 입력해 주세요 ✍️</span>
        </div>
        <button
          onClick={onFocusInput}
          className="shrink-0 px-4 py-2 rounded-2xl text-xs font-semibold bg-gradient-to-r from-[#F43F5E] to-[#E11D48] hover:from-[#E11D48] hover:to-[#BE123C] text-white transition flex items-center gap-1.5 shadow-sm"
        >
          <MessageSquarePlus className="w-3.5 h-3.5 text-amber-200" />
          <span>자유 질문 입력</span>
        </button>
      </div>
    </div>
  );
};
