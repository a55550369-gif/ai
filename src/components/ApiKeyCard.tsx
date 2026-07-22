import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Key,
  CheckCircle2,
  Lock,
  ExternalLink,
  Eye,
  EyeOff,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';

interface ApiKeyCardProps {
  apiKey: string;
  isVerified: boolean;
  onVerifyKey: (key: string) => Promise<{ success: boolean; message?: string }>;
  onResetKey: () => void;
  onStartChat: () => void;
  id?: string;
}

export const ApiKeyCard: React.FC<ApiKeyCardProps> = ({
  apiKey,
  isVerified,
  onVerifyKey,
  onResetKey,
  onStartChat,
  id = 'api-key-section',
}) => {
  const [inputKey, setInputKey] = useState(apiKey || '');
  const [showKey, setShowKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(
    isVerified ? 'Gemini API 키 승인이 완료되어 모든 서비스를 이용하실 수 있습니다.' : null
  );

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = inputKey.trim();
    if (!trimmed) {
      setErrorMessage('Gemini API 키를 입력해 주세요.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const result = await onVerifyKey(trimmed);
    setLoading(false);

    if (result.success) {
      setSuccessMessage(result.message || 'Gemini API 키 승인 성공! 이제 챗봇 및 모든 메뉴를 사용하실 수 있습니다.');
    } else {
      setErrorMessage(result.message || '유효하지 않은 Gemini API 키입니다. 다시 확인해 주세요.');
    }
  };

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`rounded-3xl border p-6 sm:p-8 shadow-xl transition-all relative overflow-hidden ${
        isVerified
          ? 'bg-gradient-to-br from-white via-[#FFF7F8] to-[#FFF0F3] border-[#FECDD3]'
          : 'bg-white border-rose-300 ring-2 ring-rose-200/60'
      }`}
    >
      {/* Decorative background glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-rose-200/30 rounded-full blur-2xl pointer-events-none"></div>

      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-[#FFE4E6]">
        <div className="flex items-center gap-3">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
              isVerified
                ? 'bg-emerald-100 text-emerald-600 border-emerald-200'
                : 'bg-[#FFE4E6] text-[#E11D48] border-[#FECDD3]'
            }`}
          >
            {isVerified ? <CheckCircle2 className="w-6 h-6 text-emerald-600" /> : <Key className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-[#3A2E33]">
                Gemini API 키 등록 및 승인 🌷
              </h2>
            </div>
            <p className="text-xs text-[#6E5A61] mt-0.5">
              서비스 이용을 위한 필수 보안 승인 절차입니다.
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="shrink-0">
          {isVerified ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              ✅ API 키 승인 완료
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold shadow-2xs">
              <Lock className="w-3.5 h-3.5 text-rose-600" />
              🔒 승인 필요 (메뉴 잠김)
            </span>
          )}
        </div>
      </div>

      {/* Explanation & Info */}
      <div className="space-y-4">
        <p className="text-xs sm:text-sm text-[#4A3B40] leading-relaxed">
          {isVerified ? (
            <span>
              Gemini API 키 승인이 완료되었습니다. 온보딩 챗봇 대화 및 모든 카테고리 FAQ, 내 가이드 노트 기능을 사용하실 수 있습니다.
            </span>
          ) : (
            <span>
              온보딩 가이드 챗봇 서비스를 사용하시려면 먼저 <strong className="text-[#BE123C] font-semibold">Google Gemini API 키</strong>를 입력하고 승인을 받아야 합니다. 승인을 받지 않으면 다른 메뉴 및 대화 기능이 제한됩니다.
            </span>
          )}
        </p>

        {/* External Link to Google AI Studio */}
        <div className="p-3.5 bg-[#FFF5F7] rounded-2xl border border-[#FECDD3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs">
          <div className="flex items-center gap-2 text-[#5C4D52]">
            <ShieldCheck className="w-4 h-4 text-[#E11D48] shrink-0" />
            <span>API 키가 없으신가요? Google AI Studio에서 무료로 즉시 발급받으실 수 있습니다.</span>
          </div>
          <a
            href="https://aistudio.google.com/app/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#FFE4E6] text-[#BE123C] border border-[#FECDD3] font-semibold text-xs transition shrink-0"
          >
            <span>Google AI Studio 키 발급</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Input Form */}
        {!isVerified ? (
          <form onSubmit={handleVerify} className="space-y-3 pt-1">
            <label className="block text-xs font-semibold text-[#3A2E33]">
              Gemini API Key 입력 <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={inputKey}
                onChange={(e) => {
                  setInputKey(e.target.value);
                  setErrorMessage(null);
                }}
                placeholder="AIzaSy... (Gemini API 키를 여기에 입력하세요)"
                disabled={loading}
                className="w-full pl-4 pr-11 py-3 text-sm bg-white border border-[#FECDD3] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-[#F43F5E] text-[#3A2E33] placeholder-[#A08A91] shadow-2xs font-mono"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-3 text-[#8A757C] hover:text-[#3A2E33] p-1 rounded-lg transition"
                title={showKey ? 'API 키 숨기기' : 'API 키 표시'}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Error Display */}
            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </motion.div>
            )}

            {/* Submit Action */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="submit"
                disabled={loading || !inputKey.trim()}
                className="w-full sm:w-auto px-7 py-3 rounded-2xl bg-gradient-to-r from-[#F43F5E] to-[#E11D48] hover:from-[#E11D48] hover:to-[#BE123C] text-white font-semibold text-sm transition shadow-md shadow-rose-200 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-amber-200" />
                    <span>Gemini API 키 승인 검증 중...</span>
                  </>
                ) : (
                  <>
                    <Key className="w-4 h-4 text-amber-200" />
                    <span>Gemini API 키 승인 받기 🔑</span>
                  </>
                )}
              </button>

              <span className="text-[11px] text-[#8A757C]">
                ※ 입력한 API 키는 브라우저 로컬 저장소에 안전하게 유지됩니다.
              </span>
            </div>
          </form>
        ) : (
          <div className="space-y-4 pt-1">
            {/* Success Banner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 flex items-start gap-3"
            >
              <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-emerald-900 mb-0.5">
                  🎉 Gemini API 키 승인이 완료되었습니다!
                </p>
                <p className="text-emerald-700">
                  모든 온보딩 FAQ, 챗봇 대화, 카테고리 메뉴가 정상 해제되었습니다. 바로 상담을 시작하실 수 있습니다.
                </p>
              </div>
            </motion.div>

            {/* Verified Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <button
                onClick={onStartChat}
                className="w-full sm:w-auto px-7 py-3 rounded-2xl bg-gradient-to-r from-[#F43F5E] to-[#E11D48] hover:from-[#E11D48] hover:to-[#BE123C] text-white font-semibold text-sm transition shadow-md shadow-rose-200 flex items-center justify-center gap-2"
              >
                <span>온보딩 챗봇 상담 시작하기 🌷</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onResetKey}
                className="w-full sm:w-auto px-4 py-3 rounded-2xl bg-white hover:bg-[#FFF5F7] text-[#6E5A61] hover:text-[#3A2E33] border border-[#FECDD3] font-medium text-xs transition flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#8A757C]" />
                <span>API 키 재설정 / 승인 해제</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};
