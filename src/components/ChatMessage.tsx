import React, { useState } from 'react';
import { Message, BookmarkedGuide } from '../types';
import {
  Building2,
  User,
  Copy,
  Check,
  Bookmark,
  BookmarkCheck,
  Star,
  Search,
  ExternalLink,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ChatMessageProps {
  message: Message;
  onSelectQuestion: (question: string) => void;
  onBookmark: (guide: Omit<BookmarkedGuide, 'id' | 'savedAt'>) => void;
  isBookmarked: boolean;
  onOpenHotlines: () => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  onSelectQuestion,
  onBookmark,
  isBookmarked,
  onOpenHotlines,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (message.role === 'user') {
    return (
      <div className="flex justify-end my-4 animate-fade-in">
        <div className="flex items-start gap-2.5 max-w-[85%] sm:max-w-[75%]">
          <div className="bg-gradient-to-r from-[#F43F5E] to-[#E11D48] text-white p-4 rounded-2xl rounded-tr-xs shadow-sm border border-rose-300">
            <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-medium">
              {message.content}
            </p>
            <span className="text-[10px] text-rose-100 mt-1.5 block text-right font-normal">
              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-[#FFE4E6] text-[#BE123C] flex items-center justify-center shrink-0 shadow-xs mt-1 border border-[#FECDD3]">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    );
  }

  // Parse structured sections from bot message content
  const parseSections = (text: string) => {
    const starMatch = text.match(/⭐\s*(?:다음으로 가장 추천하는 질문|다음 추천 질문|다음 추천)?[\s\n]*["'「]?([^"'\n\r]+)["'」]?/);
    const starQuestion = starMatch ? starMatch[1].trim() : null;

    const searchMatch = text.match(/🔎\s*함께 보면 좋은 질문[\s\S]*$/);
    const relatedQuestions: string[] = [];
    if (searchMatch) {
      const lines = searchMatch[0].split('\n');
      lines.forEach((line) => {
        const qMatch = line.match(/^\s*(?:\d+\.|\-|\*)\s*["'「]?([^"'\n\r]+)["'」]?/);
        if (qMatch && qMatch[1].trim()) {
          relatedQuestions.push(qMatch[1].trim());
        }
      });
    }

    const topicMatch = text.match(/📌\s*([^\n\r]+)/);
    const topic = topicMatch ? topicMatch[1].replace(/[\[\]]/g, '').trim() : '온보딩 가이드';

    return { topic, starQuestion, relatedQuestions };
  };

  const { topic, starQuestion, relatedQuestions } = parseSections(message.content);

  const handleBookmarkClick = () => {
    onBookmark({
      topic,
      question: topic,
      content: message.content,
    });
  };

  return (
    <div className="flex justify-start my-4 animate-fade-in">
      <div className="flex items-start gap-3 max-w-full sm:max-w-[95%] w-full">
        {/* Bot Avatar */}
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F43F5E] to-[#E11D48] text-white flex items-center justify-center shrink-0 shadow-md shadow-rose-200 mt-0.5">
          <Building2 className="w-5 h-5 text-white" />
        </div>

        {/* Message Card */}
        <div className="flex-1 bg-white rounded-3xl rounded-tl-none p-5 sm:p-6 border border-[#FECDD3] shadow-xs text-[#3A2E33] leading-relaxed">
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#FFE4E6] text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-[#3A2E33]">온보딩 가이드 챗봇 🌷</span>
              <span className="px-2 py-0.5 rounded-lg bg-[#FFE4E6] text-[#BE123C] font-semibold text-[10px] border border-[#FECDD3]">
                법령 근거
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleBookmarkClick}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold transition ${
                  isBookmarked
                    ? 'bg-[#FFE4E6] text-[#BE123C] border border-[#FECDD3]'
                    : 'bg-[#FFF5F7] hover:bg-[#FFE4E6] text-[#6E5A61] border border-[#FECDD3]'
                }`}
                title="가이드 노트에 저장"
              >
                {isBookmarked ? (
                  <>
                    <BookmarkCheck className="w-3.5 h-3.5 text-[#E11D48]" />
                    <span>저장됨</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5 text-[#8A757C]" />
                    <span>가이드 저장</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopy}
                className="p-1.5 text-[#8A757C] hover:text-[#3A2E33] hover:bg-[#FFE4E6] rounded-xl transition"
                title="답변 전체 복사"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Formatted Content */}
          <div className="markdown-body prose prose-stone max-w-none text-xs sm:text-sm leading-relaxed space-y-2">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }) => <p className="mb-2 leading-relaxed text-[#4A3B40]">{children}</p>,
                h1: ({ children }) => <h1 className="font-semibold text-lg text-[#3A2E33] mt-3 mb-1.5">{children}</h1>,
                h2: ({ children }) => <h2 className="font-semibold text-base text-[#3A2E33] mt-2.5 mb-1">{children}</h2>,
                h3: ({ children }) => <h3 className="font-semibold text-sm text-[#3A2E33] mt-2 mb-1">{children}</h3>,
                ul: ({ children }) => <ul className="list-disc pl-5 my-2 space-y-1 text-[#4A3B40]">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal pl-5 my-2 space-y-1 text-[#4A3B40]">{children}</ol>,
                li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                strong: ({ children }) => <strong className="font-semibold text-[#2D2327]">{children}</strong>,
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E11D48] hover:underline font-semibold inline-flex items-center gap-0.5"
                  >
                    {children}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-[#F43F5E] bg-[#FFF5F7] p-3 my-2 rounded-r-2xl text-[#4A3B40] italic">
                    {children}
                  </blockquote>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>

          {/* Interactive Recommended Questions Panel */}
          {(starQuestion || (relatedQuestions && relatedQuestions.length > 0)) && (
            <div className="mt-5 pt-4 border-t border-[#FFE4E6] bg-[#FFF5F7] -mx-5 -mb-5 sm:-mx-6 sm:-mb-6 p-5 rounded-b-3xl space-y-3">
              {starQuestion && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#BE123C] mb-2">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>다음으로 가장 추천하는 질문</span>
                  </div>
                  <button
                    onClick={() => onSelectQuestion(starQuestion)}
                    className="w-full text-left p-3.5 bg-white hover:border-[#F43F5E] border border-[#FECDD3] rounded-2xl transition text-xs text-[#3A2E33] flex items-center justify-between group shadow-2xs font-medium"
                  >
                    <span>"{starQuestion}"</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#E11D48] shrink-0" />
                  </button>
                </div>
              )}

              {relatedQuestions && relatedQuestions.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5C4D52] mb-2">
                    <Search className="w-3.5 h-3.5 text-[#8A757C]" />
                    <span>함께 보면 좋은 질문</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {relatedQuestions.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => onSelectQuestion(q)}
                        className="text-left p-2.5 bg-white hover:bg-[#E11D48] hover:text-white border border-[#FECDD3] rounded-2xl transition text-xs text-[#3A2E33] truncate flex items-center justify-between group font-medium"
                        title={q}
                      >
                        <span className="truncate">{q}</span>
                        <span className="text-[10px] font-semibold text-[#E11D48] group-hover:text-amber-200 ml-1 shrink-0">
                          질문하기
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Timestamp */}
          <div className="text-[10px] text-[#8A757C] mt-3 text-right">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
};

