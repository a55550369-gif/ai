import React from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Zap,
  CheckCircle2,
  PhoneCall,
  ArrowRight,
  Sparkles,
  FileText,
  FileCheck,
  Calendar,
  Shirt,
  UserCheck,
  Mail,
  Scale,
  ExternalLink,
  Bookmark,
  Building2,
  Clock,
  Lock,
} from 'lucide-react';
import { PRESET_QUESTIONS, WHITELIST_SOURCES } from '../data/presetQuestions';
import tulipBanner from '../assets/images/tulip_sunset_banner_1784699861425.jpg';
import { ApiKeyCard } from './ApiKeyCard';

interface LandingHeroProps {
  onStartChat: (presetQuestion?: string) => void;
  onOpenHotlines: () => void;
  apiKey: string;
  isApiKeyVerified: boolean;
  onVerifyKey: (key: string) => Promise<{ success: boolean; message?: string }>;
  onResetKey: () => void;
}

const PRESET_ICONS: Record<string, React.ElementType> = {
  Shirt,
  FileCheck,
  Calendar,
  ShieldCheck,
  Mail,
  UserCheck,
};

export const LandingHero: React.FC<LandingHeroProps> = ({
  onStartChat,
  onOpenHotlines,
  apiKey,
  isApiKeyVerified,
  onVerifyKey,
  onResetKey,
}) => {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#FFF0F3] via-[#FFF7F8] to-[#FFFBEB] text-[#3A2E33] overflow-y-auto px-4 py-8 sm:py-12 flex flex-col justify-between">
      <div className="max-w-6xl mx-auto w-full space-y-10 sm:space-y-12">
        {/* Top Hero Header Section */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFE4E6] border border-[#FECDD3] text-[#BE123C] text-xs font-semibold shadow-xs"
          >
            <ShieldCheck className="w-4 h-4 text-[#E11D48]" />
            <span className="text-xs">대한민국 노동관계 법령 기준 · 신입사원 온보딩 가이드 🌷</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-[#3A2E33] leading-tight"
          >
            첫 직장생활의 모든 궁금증,<br />
            <span className="bg-gradient-to-r from-[#E11D48] via-[#F43F5E] to-[#D97706] bg-clip-text text-transparent">
              30초 만에 정확하게
            </span> 해결하세요 🌷
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-[#5C4D52] leading-relaxed font-normal"
          >
            근로계약서 필수 점검 사항부터 1년 미만 연차 유급휴가, 수습기간 4대보험, 상사 이메일 작성법까지.<br className="hidden sm:inline" />
            할루시네이션 없는 <strong className="text-[#BE123C] font-semibold">대한민국 근로기준법 및 8대 공식 출처 기반</strong> 전문 FAQ 챗봇입니다.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
          >
            <button
              onClick={() => onStartChat()}
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#F43F5E] to-[#E11D48] hover:from-[#E11D48] hover:to-[#BE123C] text-white font-medium text-base transition shadow-lg shadow-rose-200 flex items-center justify-center gap-2 group border border-rose-200"
            >
              <span>
                {isApiKeyVerified ? '온보딩 챗봇 상담 시작하기 🌷' : '온보딩 챗봇 상담 시작하기 🔒 (승인 필요)'}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onOpenHotlines}
              className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-white hover:bg-[#FFF5F7] text-[#3A2E33] border border-[#FECDD3] font-semibold text-sm transition flex items-center justify-center gap-2 shadow-xs"
            >
              <PhoneCall className="w-4 h-4 text-[#E11D48]" />
              <span>고용노동부 1350 & 공식 출처</span>
            </button>
          </motion.div>
        </div>

        {/* Gemini API Key Registration Card */}
        <div className="max-w-3xl mx-auto w-full">
          <ApiKeyCard
            id="api-key-section"
            apiKey={apiKey}
            isVerified={isApiKeyVerified}
            onVerifyKey={onVerifyKey}
            onResetKey={onResetKey}
            onStartChat={() => onStartChat()}
          />
        </div>

        {/* Live Motion Graphic Preview Demo Card with Pastel Tulip Sunset Artwork */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="relative bg-white/90 rounded-3xl border border-[#FECDD3] p-5 sm:p-8 shadow-xl backdrop-blur-xl overflow-hidden"
        >
          {/* Ambient Soft Glows */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-rose-200/40 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-amber-200/40 rounded-full blur-3xl pointer-events-none"></div>

          {/* Banner Artwork Container */}
          <div className="relative mb-6 rounded-2xl overflow-hidden shadow-md border border-[#FFE4E6]">
            <img
              src={tulipBanner}
              alt="파스텔 튤립 노을 풍경"
              referrerPolicy="no-referrer"
              className="w-full h-44 sm:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FFF0F3]/90 via-transparent to-transparent flex items-end p-4">
              <span className="text-xs text-[#BE123C] bg-white/90 px-3 py-1 rounded-full shadow-xs border border-[#FECDD3] font-medium">
                🌷 파스텔 튤립 & 노을 테마 온보딩 가이드
              </span>
            </div>
          </div>

          {/* Window Mockup Top Bar */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#FFE4E6]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-400/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-400/80"></div>
              <span className="ml-2 text-xs text-[#8A757C] font-mono hidden sm:inline">
                onboarding-guide-bot.kr / verified legal compliance
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#BE123C] bg-[#FFE4E6] px-2.5 py-0.5 rounded-full border border-[#FECDD3] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48] animate-ping"></span>
              실시간 검증 모듈 가동 중
            </span>
          </div>

          {/* Interactive Core Feature Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Engine Feature 1 */}
            <div className="bg-[#FFF5F7] p-4 rounded-2xl border border-[#FECDD3]/80 hover:border-[#F43F5E] transition">
              <div className="w-9 h-9 rounded-xl bg-[#FFE4E6] flex items-center justify-center text-[#E11D48] mb-3 border border-[#FECDD3]">
                <Scale className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-[#3A2E33] mb-1">법령 출처 100% 명시</h3>
              <p className="text-xs text-[#6E5A61] leading-relaxed">
                근로기준법 제60조, 남녀고용평등법 등 법 조항을 명확히 제시하여 불안감을 해소합니다.
              </p>
            </div>

            {/* Engine Feature 2 */}
            <div className="bg-[#FFFBF5] p-4 rounded-2xl border border-[#FED7AA]/80 hover:border-[#F97316] transition">
              <div className="w-9 h-9 rounded-xl bg-[#FFEDD5] flex items-center justify-center text-[#D97706] mb-3 border border-[#FED7AA]">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-[#3A2E33] mb-1">5단계 체계적 답변</h3>
              <p className="text-xs text-[#6E5A61] leading-relaxed">
                '결론 → 이유 → 실행방법 → 실수 → 실전 Tip' 순서로 읽기 쉽게 원스톱 정리합니다.
              </p>
            </div>

            {/* Engine Feature 3 */}
            <div className="bg-[#F7FEE7] p-4 rounded-2xl border border-[#D9F99D]/80 hover:border-[#65A30D] transition">
              <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] flex items-center justify-center text-[#4D6228] mb-3 border border-[#D9F99D]">
                <Lock className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-[#3A2E33] mb-1">검증된 화이트리스트</h3>
              <p className="text-xs text-[#6E5A61] leading-relaxed">
                고용노동부, 국가법령정보센터, 4대사회보험 등 공식 정부기관 사이트만 안전 연결합니다.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 6 FAQ Quick Start Cards with Motion Hover */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#3A2E33] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#E11D48]" />
                신입사원 빈출 질문 Top 6 (원클릭 질문)
              </h2>
              <p className="text-xs text-[#7A676E] mt-0.5">카드를 클릭하면 바로 AI 챗봇이 검증된 답변을 생성합니다.</p>
            </div>
            <button
              onClick={() => onStartChat()}
              className="text-xs text-[#E11D48] hover:text-[#BE123C] flex items-center gap-1 transition font-semibold"
            >
              <span>전체 보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {PRESET_QUESTIONS.map((preset, idx) => {
              const Icon = PRESET_ICONS[preset.iconName] || Shirt;
              return (
                <motion.button
                  key={preset.num}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * idx }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  onClick={() => onStartChat(preset.question)}
                  className="group text-left p-4 rounded-2xl bg-white hover:bg-[#FFF5F7] border border-[#FECDD3]/80 hover:border-[#F43F5E] shadow-sm transition-all flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-7 h-7 rounded-xl bg-[#FFE4E6] text-[#BE123C] text-sm font-semibold flex items-center justify-center border border-[#FECDD3]">
                      {preset.num}
                    </span>
                    <span className="text-[10px] font-semibold text-[#8A757C] group-hover:text-[#BE123C]">
                      {preset.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-medium text-[#3A2E33] group-hover:text-[#BE123C] leading-snug mb-1">
                      {preset.question}
                    </h3>
                    <p className="text-[11px] text-[#7A676E] line-clamp-1">{preset.description}</p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-[#FFE4E6] flex items-center justify-between text-[10px] text-[#E11D48] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>30초 내 답변 생성</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* 8 Official Whitelist Domain Bar */}
        <div className="bg-white/80 rounded-2xl p-5 border border-[#FECDD3] text-center space-y-3 shadow-xs">
          <p className="text-xs text-[#5C4D52] font-semibold uppercase tracking-wider">
            🛡️ 법적 신뢰성을 담보하는 8대 공식 화이트리스트 도메인
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#5C4D52]">
            {WHITELIST_SOURCES.map((s, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-xl bg-[#FFF5F7] border border-[#FECDD3] text-[11px] text-[#3A2E33] font-medium"
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="mt-12 text-center text-xs text-[#8A757C]">
        © Onboarding Guide Bot · 대한민국 노동관계 법령 기준 상담 안내
      </div>
    </div>
  );
};

