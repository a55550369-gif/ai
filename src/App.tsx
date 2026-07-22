import React, { useState, useEffect, useRef } from 'react';
import { Message, BookmarkedGuide } from './types';
import { INITIAL_GREETING_MESSAGE } from './data/presetQuestions';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { RightSidebar } from './components/RightSidebar';
import { ChatMessage } from './components/ChatMessage';
import { PresetGrid } from './components/PresetGrid';
import { CategoryFilter } from './components/CategoryFilter';
import { CategoryHeaderBar } from './components/CategoryHeaderBar';
import { LandingHero } from './components/LandingHero';
import { HotlinesModal } from './components/HotlinesModal';
import { SavedGuidesDrawer } from './components/SavedGuidesDrawer';
import { Send, Mic, MicOff, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<'landing' | 'chat'>('landing');

  // Gemini API Key State
  const [apiKey, setApiKey] = useState<string>('');
  const [isApiKeyVerified, setIsApiKeyVerified] = useState<boolean>(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial-greeting',
      role: 'model',
      content: INITIAL_GREETING_MESSAGE,
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [bookmarkedGuides, setBookmarkedGuides] = useState<BookmarkedGuide[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [isHotlinesOpen, setIsHotlinesOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);

  // Load Bookmarked Guides & Stored API Key on Mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('onboarding_guides_bookmarks');
      if (saved) {
        setBookmarkedGuides(JSON.parse(saved));
      }
      const storedKey = localStorage.getItem('gemini_api_key_v1');
      if (storedKey) {
        setApiKey(storedKey);
        // Auto-verify stored key
        fetch('/api/verify-key', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ apiKey: storedKey }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.ok) {
              setIsApiKeyVerified(true);
            } else {
              setIsApiKeyVerified(false);
            }
          })
          .catch(() => {
            setIsApiKeyVerified(false);
          });
      }
    } catch (e) {
      console.error('Failed to initialize app storage', e);
    }
  }, []);

  const handleVerifyApiKey = async (keyToVerify: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const res = await fetch('/api/verify-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: keyToVerify }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setApiKey(keyToVerify);
        setIsApiKeyVerified(true);
        localStorage.setItem('gemini_api_key_v1', keyToVerify);
        return { success: true, message: data.message };
      } else {
        setIsApiKeyVerified(false);
        return { success: false, message: data.error || 'Gemini API 키 승인에 실패했습니다.' };
      }
    } catch (err: any) {
      setIsApiKeyVerified(false);
      return { success: false, message: '서버 연결 오류가 발생했습니다. 네트워크 상태를 확인해 주세요.' };
    }
  };

  const handleResetApiKey = () => {
    setApiKey('');
    setIsApiKeyVerified(false);
    localStorage.removeItem('gemini_api_key_v1');
    setActiveView('landing');
  };

  const handleFocusApiKeySection = () => {
    setActiveView('landing');
    setTimeout(() => {
      const el = document.getElementById('api-key-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  // Auto Scroll to Bottom on New Message
  useEffect(() => {
    if (activeView === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, activeView]);

  // Speech Recognition setup
  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.lang = 'ko-KR';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsVoiceListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsVoiceListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsVoiceListening(false);
      };
    }
  }, []);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('사용하시는 브라우저가 음성 입력을 지원하지 않습니다. 크롬 브라우저 사용을 권장합니다.');
      return;
    }

    if (isVoiceListening) {
      recognitionRef.current.stop();
      setIsVoiceListening(false);
    } else {
      recognitionRef.current.start();
      setIsVoiceListening(true);
    }
  };

  const saveBookmarksToStorage = (updated: BookmarkedGuide[]) => {
    setBookmarkedGuides(updated);
    try {
      localStorage.setItem('onboarding_guides_bookmarks', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save bookmarks', e);
    }
  };

  const handleToggleBookmark = (guideData: Omit<BookmarkedGuide, 'id' | 'savedAt'>) => {
    const existingIndex = bookmarkedGuides.findIndex((g) => g.content === guideData.content);
    if (existingIndex > -1) {
      const updated = bookmarkedGuides.filter((_, idx) => idx !== existingIndex);
      saveBookmarksToStorage(updated);
    } else {
      const newGuide: BookmarkedGuide = {
        id: `guide-${Date.now()}`,
        topic: guideData.topic || '온보딩 가이드',
        question: guideData.question || '질문 내용',
        content: guideData.content,
        savedAt: new Date().toLocaleDateString('ko-KR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
      };
      saveBookmarksToStorage([newGuide, ...bookmarkedGuides]);
    }
  };

  const handleRemoveBookmark = (id: string) => {
    const updated = bookmarkedGuides.filter((g) => g.id !== id);
    saveBookmarksToStorage(updated);
  };

  const handleClearAllBookmarks = () => {
    if (confirm('저장된 모든 온보딩 가이드 노트를 삭제하시겠습니까?')) {
      saveBookmarksToStorage([]);
    }
  };

  const handleSend = async (customMessage?: string) => {
    // Check API Key Verification Guard
    if (!isApiKeyVerified) {
      handleFocusApiKeySection();
      return;
    }

    const query = (customMessage || input).trim();

    // Switch to Chat View if from landing page
    setActiveView('chat');

    if (!query || isLoading) return;

    setErrorMessage(null);
    setInput('');

    // Append User Message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsLoading(true);

    // Prepare placeholder for model streaming response
    const botMsgId = `bot-${Date.now()}`;
    const initialBotMsg: Message = {
      id: botMsgId,
      role: 'model',
      content: '',
      timestamp: new Date(),
      isStreaming: true,
    };

    setMessages((prev) => [...prev, initialBotMsg]);

    try {
      const history = updatedMessages
        .filter((m) => m.id !== 'initial-greeting')
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-gemini-api-key': apiKey,
        },
        body: JSON.stringify({
          message: query,
          history: history.slice(-6),
        }),
      });

      if (!response.ok) {
        throw new Error(`서버 응답 오류 (${response.status})`);
      }

      if (!response.body) {
        throw new Error('응답 본문이 비어 있습니다.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedContent = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.replace(/^data:\s*/, '').trim();

            if (dataStr === '[DONE]') {
              break;
            }

            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.error) {
                throw new Error(parsed.error);
              }
              if (parsed.text) {
                accumulatedContent += parsed.text;
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === botMsgId
                      ? { ...msg, content: accumulatedContent, isStreaming: true }
                      : msg
                  )
                );
              }
            } catch (e) {
              // ignore JSON chunk errors
            }
          }
        }
      }

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === botMsgId ? { ...msg, isStreaming: false } : msg
        )
      );
    } catch (err: any) {
      console.error('Chat Error:', err);
      setErrorMessage(err.message || '답변을 불러오는 도중 오류가 발생했습니다.');
      setMessages((prev) => prev.filter((msg) => msg.id !== botMsgId));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    if (confirm('대화를 초기화하고 처음 인사말로 돌아가시겠습니까?')) {
      setMessages([
        {
          id: 'initial-greeting',
          role: 'model',
          content: INITIAL_GREETING_MESSAGE,
          timestamp: new Date(),
        },
      ]);
      setErrorMessage(null);
    }
  };

  const handlePrintGuide = () => {
    window.print();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="w-full h-screen bg-[#F8F9F5] text-stone-900 font-sans flex flex-col overflow-hidden">
      {/* Header Bar */}
      <Header
        savedCount={bookmarkedGuides.length}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
        onOpenHotlines={() => setIsHotlinesOpen(true)}
        onResetChat={handleResetChat}
        onPrintGuide={handlePrintGuide}
        activeView={activeView}
        onToggleView={(view) => {
          if (view === 'chat' && !isApiKeyVerified) {
            handleFocusApiKeySection();
          } else {
            setActiveView(view);
          }
        }}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        isMobileSidebarOpen={isMobileSidebarOpen}
        isApiKeyVerified={isApiKeyVerified}
        onFocusApiKeySection={handleFocusApiKeySection}
      />

      {/* Main Body Content View (Landing or Chat) */}
      {activeView === 'landing' ? (
        <LandingHero
          apiKey={apiKey}
          isApiKeyVerified={isApiKeyVerified}
          onVerifyKey={handleVerifyApiKey}
          onResetKey={handleResetApiKey}
          onStartChat={(presetQ) => {
            if (!isApiKeyVerified) {
              handleFocusApiKeySection();
              return;
            }
            if (presetQ) {
              handleSend(presetQ);
            } else {
              setActiveView('chat');
            }
          }}
          onOpenHotlines={() => setIsHotlinesOpen(true)}
        />
      ) : (
        <div className="flex-1 flex overflow-hidden relative bg-[#F8F9F5]">
          {/* Left Sidebar (Desktop) */}
          <div className="hidden lg:block h-full shrink-0">
            <Sidebar
              activeCategory={activeCategory}
              onSelectCategory={(catId) => {
                if (!isApiKeyVerified) {
                  handleFocusApiKeySection();
                } else {
                  setActiveCategory(catId);
                  setActiveView('chat');
                }
              }}
              onOpenHotlines={() => setIsHotlinesOpen(true)}
              isApiKeyVerified={isApiKeyVerified}
              onFocusApiKeySection={handleFocusApiKeySection}
            />
          </div>

          {/* Mobile Left Sidebar Drawer */}
          {isMobileSidebarOpen && (
            <div className="fixed inset-0 z-50 flex lg:hidden bg-stone-950/60 backdrop-blur-sm animate-fade-in">
              <div className="h-full bg-white w-72 shadow-2xl relative">
                <Sidebar
                  activeCategory={activeCategory}
                  onSelectCategory={(catId) => {
                    if (!isApiKeyVerified) {
                      handleFocusApiKeySection();
                    } else {
                      setActiveCategory(catId);
                      setActiveView('chat');
                    }
                    setIsMobileSidebarOpen(false);
                  }}
                  onOpenHotlines={() => {
                    setIsHotlinesOpen(true);
                    setIsMobileSidebarOpen(false);
                  }}
                  isApiKeyVerified={isApiKeyVerified}
                  onFocusApiKeySection={handleFocusApiKeySection}
                />
              </div>
              <div className="flex-1" onClick={() => setIsMobileSidebarOpen(false)}></div>
            </div>
          )}

          {/* Center Main Chat Layout */}
          <main className="flex-1 flex flex-col h-full overflow-hidden relative bg-[#F8F9F5]">
            {/* Top Category Header Bar */}
            <CategoryHeaderBar
              activeCategory={activeCategory}
              onSelectCategory={(catId) => setActiveCategory(catId)}
              onSelectQuestion={(q) => handleSend(q)}
            />

            {/* Scrollable Chat Feed Area */}
            <section className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col space-y-4 max-w-4xl mx-auto w-full">
              {messages.map((msg) => (
                <React.Fragment key={msg.id}>
                  <ChatMessage
                    message={msg}
                    onSelectQuestion={(q) => handleSend(q)}
                    onBookmark={handleToggleBookmark}
                    isBookmarked={bookmarkedGuides.some((g) => g.content === msg.content)}
                    onOpenHotlines={() => setIsHotlinesOpen(true)}
                  />

                  {/* Display Preset Grid & Category Browsing under initial greeting */}
                  {msg.id === 'initial-greeting' && messages.length === 1 && (
                    <div className="animate-fade-in space-y-4 my-2">
                      <PresetGrid
                        onSelectQuestion={(q) => handleSend(q)}
                        onFocusInput={() => inputRef.current?.focus()}
                        activeCategory={activeCategory}
                      />
                      <CategoryFilter
                        onSelectQuestion={(q) => handleSend(q)}
                        activeCategory={activeCategory}
                        onSelectCategory={(catId) => setActiveCategory(catId)}
                      />
                    </div>
                  )}
                </React.Fragment>
              ))}

              {/* Streaming Loading Box */}
              {isLoading && (
                <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-[#FECDD3] shadow-xs my-2 animate-pulse max-w-md">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F43F5E] to-[#E11D48] text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4 animate-spin text-amber-200" />
                  </div>
                  <div className="text-xs font-semibold text-[#3A2E33]">
                    대한민국 노동관계 법령을 조항별로 정확하게 다듬는 중입니다...🌷
                  </div>
                </div>
              )}

              {/* Error Notice */}
              {errorMessage && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center justify-between text-xs text-red-700 my-2">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{errorMessage}</span>
                  </div>
                  <button
                    onClick={() => handleSend()}
                    className="px-3 py-1 bg-red-600 text-white rounded-xl font-semibold text-[11px] hover:bg-red-700 transition"
                  >
                    다시 시도
                  </button>
                </div>
              )}

              <div ref={messagesEndRef} />
            </section>

            {/* Bottom Footer Input */}
            <footer className="p-4 sm:p-6 bg-white border-t border-[#FECDD3] shrink-0">
              <div className="max-w-3xl mx-auto">
                <div className="flex items-center gap-3 bg-[#FFF5F7] border border-[#FECDD3] rounded-2xl px-4 py-2.5 shadow-xs focus-within:ring-2 focus-within:ring-[#F43F5E] focus-within:bg-white transition-all">
                  <span className="text-rose-400 text-sm select-none">🌷</span>
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="7. 그 외에 궁금한 점을 직접 입력해 주세요 (Shift+Enter 줄바꿈)..."
                    rows={1}
                    className="bg-transparent border-none focus:outline-none text-xs sm:text-sm flex-1 text-[#3A2E33] placeholder-[#8A757C] resize-none py-1 leading-relaxed"
                  />

                  <button
                    type="button"
                    onClick={toggleVoiceInput}
                    className={`p-2 rounded-xl transition ${
                      isVoiceListening
                        ? 'bg-rose-500 text-white animate-bounce'
                        : 'text-[#8A757C] hover:text-[#3A2E33] hover:bg-[#FFE4E6]'
                    }`}
                    title={isVoiceListening ? '음성 입력 중지' : '음성 입력'}
                  >
                    {isVoiceListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => handleSend()}
                    disabled={!input.trim() || isLoading}
                    className="bg-gradient-to-r from-[#F43F5E] to-[#E11D48] text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-rose-200 hover:from-[#E11D48] hover:to-[#BE123C] disabled:bg-rose-200 disabled:from-rose-200 disabled:to-rose-200 disabled:shadow-none transition shrink-0 flex items-center gap-1.5"
                  >
                    <span>전송</span>
                    <Send className="w-3.5 h-3.5 text-amber-200" />
                  </button>
                </div>

                {/* Quick preset chips below input */}
                <div className="mt-3 flex items-center justify-between text-[11px] text-[#8A757C] flex-wrap gap-2 px-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-semibold text-[#5C4D52]">빠른 번호 선택:</span>
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <button
                        key={n}
                        onClick={() => handleSend(String(n))}
                        disabled={isLoading}
                        className="px-2.5 py-0.5 rounded-lg bg-[#FFE4E6] hover:bg-[#FECDD3] hover:text-[#BE123C] text-[#3A2E33] font-semibold border border-[#FECDD3] transition"
                      >
                        {n}번
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="hidden sm:inline text-[10px] text-[#8A757C]">© Onboarding Guide Bot 2026</span>
                    <button
                      onClick={() => setIsHotlinesOpen(true)}
                      className="text-[#E11D48] hover:underline flex items-center gap-1 font-semibold"
                    >
                      <HelpCircle className="w-3 h-3" />
                      <span>고용노동부 ☎ 1350</span>
                    </button>
                  </div>
                </div>
              </div>
            </footer>
          </main>

          {/* Right Sidebar (XL screens) */}
          <div className="hidden xl:block h-full shrink-0">
            <RightSidebar onOpenHotlines={() => setIsHotlinesOpen(true)} />
          </div>
        </div>
      )}

      {/* Modals & Drawers */}
      <HotlinesModal isOpen={isHotlinesOpen} onClose={() => setIsHotlinesOpen(false)} />
      <SavedGuidesDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedGuides={bookmarkedGuides}
        onRemoveGuide={handleRemoveBookmark}
        onClearAll={handleClearAllBookmarks}
        onSelectGuideQuestion={(q) => handleSend(q)}
      />
    </div>
  );
}
