import React, { useState } from 'react';
import { X, Bookmark, Trash2, Search, ExternalLink, Printer, Copy, Check } from 'lucide-react';
import { BookmarkedGuide } from '../types';

interface SavedGuidesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedGuides: BookmarkedGuide[];
  onRemoveGuide: (id: string) => void;
  onClearAll: () => void;
  onSelectGuideQuestion: (question: string) => void;
}

export const SavedGuidesDrawer: React.FC<SavedGuidesDrawerProps> = ({
  isOpen,
  onClose,
  savedGuides,
  onRemoveGuide,
  onClearAll,
  onSelectGuideQuestion,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const filtered = savedGuides.filter(
    (guide) =>
      guide.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-xl h-full flex flex-col shadow-2xl border-l border-slate-200">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#F43F5E] to-[#E11D48] text-white flex items-center justify-between border-b border-rose-300">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center text-white">
              <Bookmark className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-semibold text-base text-white">나의 온보딩 가이드 노트 🌷</h2>
              <p className="text-xs text-rose-100">북마크한 핵심 답변 ({savedGuides.length}개)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-rose-100 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Actions */}
        <div className="p-4 bg-[#FFF5F7] border-b border-[#FECDD3] flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#8A757C]" />
            <input
              type="text"
              placeholder="가이드 검색 (주제, 질문, 내용...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-[#FECDD3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
            />
          </div>
          {savedGuides.length > 0 && (
            <button
              onClick={onClearAll}
              className="shrink-0 px-3 py-1.5 text-xs text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition font-semibold flex items-center justify-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>전체 삭제</span>
            </button>
          )}
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16 px-4">
              <Bookmark className="w-12 h-12 text-[#A08A91] mx-auto mb-3" />
              <p className="text-[#3A2E33] font-semibold text-base">저장된 가이드가 없습니다.</p>
              <p className="text-[#8A757C] text-xs mt-1">
                챗봇 답변 하단의 『가이드 저장』 버튼을 누르면 나만의 온보딩 요약 노트를 만들 수 있습니다.
              </p>
            </div>
          ) : (
            filtered.map((guide) => (
              <div
                key={guide.id}
                className="bg-white rounded-2xl border border-[#FECDD3] p-4 shadow-sm hover:shadow transition relative group"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#FFE4E6] text-[#BE123C] font-semibold text-xs border border-[#FECDD3]">
                    {guide.topic}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopy(guide.id, guide.content)}
                      className="p-1 text-[#8A757C] hover:text-[#3A2E33] rounded transition"
                      title="복사"
                    >
                      {copiedId === guide.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => onRemoveGuide(guide.id)}
                      className="p-1 text-[#8A757C] hover:text-rose-600 rounded transition"
                      title="북마크 삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3
                  onClick={() => {
                    onSelectGuideQuestion(guide.question);
                    onClose();
                  }}
                  className="font-semibold text-sm sm:text-base text-[#3A2E33] mb-2 cursor-pointer hover:text-[#E11D48] flex items-center gap-1"
                >
                  Q. {guide.question}
                  <ExternalLink className="w-3 h-3 text-[#A08A91]" />
                </h3>

                <div className="text-xs text-[#4A3B40] bg-[#FFF5F7]/80 p-3.5 rounded-xl max-h-48 overflow-y-auto whitespace-pre-wrap leading-relaxed border border-[#FECDD3]/60 font-sans">
                  {guide.content}
                </div>

                <div className="text-[10px] text-[#8A757C] mt-2 text-right">
                  저장일: {guide.savedAt}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FFF5F7] border-t border-[#FECDD3] flex justify-between items-center text-xs text-[#6E5A61] font-medium">
          <span>총 {savedGuides.length}개의 저장 항목</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gradient-to-r from-[#F43F5E] to-[#E11D48] hover:from-[#E11D48] hover:to-[#BE123C] text-white font-semibold rounded-2xl transition"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
