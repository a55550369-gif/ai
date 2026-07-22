import React from 'react';
import { Bookmark, PhoneCall, RefreshCw, Printer, Menu, X, ShieldCheck, Sparkles, MessageSquare, Lock, Key } from 'lucide-react';

interface HeaderProps {
  savedCount: number;
  onOpenSaved: () => void;
  onOpenHotlines: () => void;
  onResetChat: () => void;
  onPrintGuide: () => void;
  activeView: 'landing' | 'chat';
  onToggleView: (view: 'landing' | 'chat') => void;
  onToggleMobileSidebar?: () => void;
  isMobileSidebarOpen?: boolean;
  isApiKeyVerified?: boolean;
  onFocusApiKeySection?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  savedCount,
  onOpenSaved,
  onOpenHotlines,
  onResetChat,
  onPrintGuide,
  activeView,
  onToggleView,
  onToggleMobileSidebar,
  isMobileSidebarOpen,
  isApiKeyVerified = false,
  onFocusApiKeySection,
}) => {
  const handleChatTabClick = () => {
    if (!isApiKeyVerified) {
      if (onFocusApiKeySection) {
        onFocusApiKeySection();
      } else {
        onToggleView('landing');
      }
    } else {
      onToggleView('chat');
    }
  };

  return (
    <header className="h-16 border-b border-[#FECDD3]/80 bg-[#FFF5F7]/95 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 z-20 shrink-0 sticky top-0 shadow-2xs">
      {/* Left side: Mobile menu toggle + Active status badge */}
      <div className="flex items-center gap-3">
        {onToggleMobileSidebar && (
          <button
            onClick={onToggleMobileSidebar}
            className="p-1.5 rounded-lg text-[#6E5A61] hover:text-[#3A2E33] hover:bg-[#FFE4E6] lg:hidden transition"
            title="메뉴 열기"
          >
            {isMobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        )}

        {/* View Switcher Pills */}
        <div className="flex items-center p-0.5 rounded-xl bg-white border border-[#FECDD3] text-xs shadow-2xs">
          <button
            onClick={() => onToggleView('landing')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition ${
              activeView === 'landing'
                ? 'bg-[#E11D48] text-white shadow-xs font-semibold'
                : 'text-[#6E5A61] hover:text-[#3A2E33]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>가이드 소개</span>
          </button>

          <button
            onClick={handleChatTabClick}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition relative ${
              activeView === 'chat'
                ? 'bg-[#F43F5E] text-white shadow-xs font-semibold'
                : 'text-[#6E5A61] hover:text-[#3A2E33]'
            }`}
            title={!isApiKeyVerified ? 'Gemini API 키 승인이 필요합니다' : '실시간 챗봇 상담'}
          >
            {isApiKeyVerified ? (
              <MessageSquare className="w-3.5 h-3.5" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-rose-500" />
            )}
            <span>실시간 챗봇</span>
            {!isApiKeyVerified && (
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping absolute -top-0.5 -right-0.5"></span>
            )}
          </button>
        </div>

        <span className="hidden md:inline-block w-px h-4 bg-[#FECDD3]"></span>

        {/* API Key Status Pill */}
        <button
          onClick={onFocusApiKeySection}
          className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition ${
            isApiKeyVerified
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
              : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
          }`}
          title="클릭 시 API 키 승인 위치로 이동"
        >
          {isApiKeyVerified ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>API 키 승인됨</span>
            </>
          ) : (
            <>
              <Lock className="w-3 h-3 text-rose-600" />
              <span>API 키 승인 필요</span>
            </>
          )}
        </button>
      </div>

      {/* Right side: Action buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenHotlines}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white hover:bg-[#FFF0F3] text-[#3A2E33] transition border border-[#FECDD3]"
          title="고객상담센터 및 화이트리스트 도메인"
        >
          <PhoneCall className="w-3.5 h-3.5 text-[#E11D48]" />
          <span className="hidden sm:inline">공식 상담 (☎1350)</span>
          <span className="sm:hidden">1350</span>
        </button>

        <button
          onClick={onOpenSaved}
          className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FFE4E6] hover:bg-[#FECDD3] text-[#BE123C] border border-[#FECDD3] transition shadow-2xs"
          title="저장한 가이드 노트"
        >
          <Bookmark className="w-3.5 h-3.5 text-[#E11D48]" />
          <span className="hidden sm:inline">내 가이드 노트</span>
          {savedCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-[#E11D48] text-white">
              {savedCount}
            </span>
          )}
        </button>

        <button
          onClick={onPrintGuide}
          className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-[#6E5A61] hover:text-[#3A2E33] hover:bg-[#FFE4E6] transition"
          title="대화 내용 인쇄"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>인쇄</span>
        </button>

        <button
          onClick={onResetChat}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-[#8A757C] hover:text-[#3A2E33] hover:bg-[#FFE4E6] transition"
          title="대화 초기화"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">초기화</span>
        </button>
      </div>
    </header>
  );
};

