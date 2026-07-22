import React from 'react';
import { CATEGORIES, CATEGORY_QUESTIONS } from '../data/presetQuestions';
import { ChevronRight, Sparkles, HelpCircle } from 'lucide-react';

interface CategoryFilterProps {
  onSelectQuestion: (question: string) => void;
  activeCategory: string;
  onSelectCategory: (catId: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  onSelectQuestion,
  activeCategory,
  onSelectCategory,
}) => {
  const selectedCategoryKey = activeCategory === 'all' ? 'prep' : activeCategory;
  const questions = CATEGORY_QUESTIONS[selectedCategoryKey] || [];

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#FECDD3] shadow-xs mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-[#E11D48]" />
        <h3 className="font-semibold text-[#3A2E33] text-sm uppercase tracking-wider">
          카테고리별 추천 질문 둘러보기
        </h3>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`shrink-0 px-3.5 py-1.5 rounded-2xl text-xs font-semibold transition ${
              selectedCategoryKey === cat.id
                ? 'bg-[#E11D48] text-white shadow-xs'
                : 'bg-[#FFF5F7] hover:bg-[#FFE4E6] text-[#6E5A61]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Recommended Questions List */}
      <div className="mt-3 space-y-1.5">
        {questions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => onSelectQuestion(q)}
            className="w-full text-left p-3 rounded-2xl bg-[#FFF5F7]/60 hover:bg-[#FFE4E6] hover:border-[#FECDD3] border border-[#FFE4E6] transition text-xs sm:text-sm text-[#3A2E33] flex items-center justify-between group"
          >
            <div className="flex items-center gap-2">
              <HelpCircle className="w-3.5 h-3.5 text-[#E11D48] shrink-0" />
              <span className="group-hover:text-[#BE123C] font-medium">{q}</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#A08A91] group-hover:text-[#E11D48] transition group-hover:translate-x-0.5" />
          </button>
        ))}
      </div>
    </div>
  );
};
