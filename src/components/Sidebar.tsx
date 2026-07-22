import React from 'react';
import { Home, Shirt, Handshake, FileText, Scale, Compass, PhoneCall, Building2, Lock } from 'lucide-react';
import { CATEGORIES } from '../data/presetQuestions';

interface SidebarProps {
  activeCategory: string;
  onSelectCategory: (catId: string) => void;
  onOpenHotlines: () => void;
  isApiKeyVerified?: boolean;
  onFocusApiKeySection?: () => void;
}

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  all: Home,
  prep: Shirt,
  etiquette: Handshake,
  contract: FileText,
  rights: Scale,
  adapt: Compass,
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeCategory,
  onSelectCategory,
  onOpenHotlines,
  isApiKeyVerified = false,
  onFocusApiKeySection,
}) => {
  const handleCategoryClick = (catId: string) => {
    if (!isApiKeyVerified) {
      if (onFocusApiKeySection) {
        onFocusApiKeySection();
      }
    } else {
      onSelectCategory(catId);
    }
  };

  return (
    <aside className="w-64 bg-[#FFF5F7] border-r border-[#FECDD3] flex flex-col shrink-0 h-full">
      {/* Brand Header */}
      <div className="p-6 border-b border-[#FFE4E6]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-[#F43F5E] to-[#E11D48] rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-md shadow-rose-200">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight text-[#3A2E33]">
              온보딩 가이드<br />챗봇 🌷
            </h1>
            <p className="text-[11px] font-medium text-[#7A676E] mt-0.5">신입사원 실무 FAQ</p>
          </div>
        </div>

        {/* Navigation Categories */}
        <nav className="space-y-1">
          <p className="text-[10px] uppercase tracking-wider text-[#8A757C] font-semibold mb-3 ml-2 flex items-center justify-between">
            <span>질문 카테고리</span>
            {!isApiKeyVerified && <span className="text-[10px] text-rose-600 font-semibold">🔒 잠김</span>}
          </p>
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Home;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`w-full text-left flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive && isApiKeyVerified
                    ? 'bg-[#FFE4E6] text-[#BE123C] font-semibold border border-[#FECDD3]'
                    : 'text-[#5C4D52] hover:bg-white/80 hover:text-[#3A2E33]'
                }`}
                title={!isApiKeyVerified ? 'Gemini API 키 승인이 필요합니다' : cat.name}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive && isApiKeyVerified ? 'text-[#E11D48]' : 'text-[#A08A91]'}`} />
                  <span>{cat.name}</span>
                </div>
                {!isApiKeyVerified && <Lock className="w-3.5 h-3.5 text-rose-400 shrink-0" />}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Support Info */}
      <div className="mt-auto p-6">
        <div
          onClick={onOpenHotlines}
          className="bg-white/90 border border-[#FECDD3] rounded-2xl p-4 cursor-pointer hover:bg-[#FFF0F3] transition shadow-2xs"
        >
          <div className="flex items-center gap-1.5 text-xs text-[#5C4D52] font-medium mb-1">
            <PhoneCall className="w-3.5 h-3.5 text-[#E11D48]" />
            <span>도움이 필요하신가요?</span>
          </div>
          <p className="text-xs font-medium text-[#3A2E33]">고용노동부 고객상담센터</p>
          <p className="text-xs text-[#E11D48] font-semibold mt-0.5">☎ 국번없이 1350</p>
        </div>
      </div>
    </aside>
  );
};

