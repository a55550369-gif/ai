import React from 'react';
import { CATEGORIES, CATEGORY_QUESTIONS } from '../data/presetQuestions';
import { Home, Shirt, Handshake, FileText, Scale, Compass, HelpCircle, Sparkles } from 'lucide-react';

interface CategoryHeaderBarProps {
  activeCategory: string;
  onSelectCategory: (catId: string) => void;
  onSelectQuestion: (question: string) => void;
}

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  all: Home,
  prep: Shirt,
  etiquette: Handshake,
  contract: FileText,
  rights: Scale,
  adapt: Compass,
};

export const CategoryHeaderBar: React.FC<CategoryHeaderBarProps> = ({
  activeCategory,
  onSelectCategory,
  onSelectQuestion,
}) => {
  const currentCategoryObj = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];
  const Icon = CATEGORY_ICONS[currentCategoryObj.id] || Home;

  const currentQuestions =
    activeCategory === 'all'
      ? Object.values(CATEGORY_QUESTIONS).flat().slice(0, 5)
      : CATEGORY_QUESTIONS[activeCategory] || [];

  return (
    <div className="bg-white/95 backdrop-blur-md border-b border-[#FECDD3] px-4 py-3 sticky top-0 z-10 shadow-2xs">
      <div className="max-w-4xl mx-auto flex flex-col gap-2.5">
        {/* Top row: Category Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <div className="flex items-center gap-1.5 shrink-0 pr-2 border-r border-[#FFE4E6]">
            <Sparkles className="w-3.5 h-3.5 text-[#E11D48]" />
            <span className="text-xs font-bold text-[#3A2E33] whitespace-nowrap">
              카테고리:
            </span>
          </div>

          {CATEGORIES.map((cat) => {
            const CatIcon = CATEGORY_ICONS[cat.id] || Home;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
                  isActive
                    ? 'bg-[#E11D48] text-white border-[#E11D48] shadow-2xs'
                    : 'bg-[#FFF5F7] hover:bg-[#FFE4E6] text-[#6E5A61] border-[#FECDD3]/60'
                }`}
              >
                <CatIcon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-[#E11D48]'}`} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom row: Question Chips for Selected Category */}
        <div className="flex items-center gap-2 overflow-x-auto pt-0.5 scrollbar-none text-xs">
          <span className="text-[11px] font-semibold text-[#8A757C] shrink-0">
            💡 {currentCategoryObj.name} 추천 질문:
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {currentQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => onSelectQuestion(q)}
                className="shrink-0 px-3 py-1 rounded-xl bg-white hover:bg-[#FFE4E6] hover:text-[#BE123C] text-[#3A2E33] border border-[#FECDD3] font-medium transition shadow-2xs flex items-center gap-1"
              >
                <HelpCircle className="w-3 h-3 text-[#E11D48]" />
                <span className="whitespace-nowrap">{q}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
