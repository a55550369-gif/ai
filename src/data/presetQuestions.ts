import { PresetQuestion, WhitelistSource } from '../types';

export const INITIAL_GREETING_MESSAGE = `안녕하세요! 첫 직장생활, 궁금하고 떨리는 게 많으시죠. 신입사원분들이 가장 많이 물어보는 질문을 모아봤어요. 번호로 선택하시거나, 7번처럼 직접 입력해 주셔도 됩니다.

1. 첫 출근인데 뭐 입고 가야 하나요?
2. 근로계약서에서 꼭 확인해야 할 게 뭔가요?
3. 입사한 지 얼마 안 됐는데 연차를 쓸 수 있나요?
4. 수습기간에도 4대보험에 가입되나요?
5. 선배·상사에게 보고나 이메일은 어떻게 쓰는 게 좋나요?
6. 회사에서 호칭은 어떻게 부르는 게 맞나요?
7. 그 외에 궁금한 점을 직접 입력해 주세요 ✍️

번호(1~6)를 입력하시거나, 궁금한 내용을 자유롭게 적어주세요. 30초 안에 핵심만 정리해 드릴게요.`;

export const PRESET_QUESTIONS: PresetQuestion[] = [
  {
    num: 1,
    label: "첫 출근 복장",
    question: "첫 출근인데 뭐 입고 가야 하나요?",
    category: "첫 출근 준비",
    iconName: "Shirt",
    description: "드레스코드 모를 때 안전한 단정한 비즈니스 캐주얼 가이드"
  },
  {
    num: 2,
    label: "근로계약서 점검",
    question: "근로계약서에서 꼭 확인해야 할 게 뭔가요?",
    category: "근로계약·입사 행정",
    iconName: "FileCheck",
    description: "임금, 근로시간, 유급휴일 등 서명 전 필수 5가지"
  },
  {
    num: 3,
    label: "신입사원 연차 사용",
    question: "입사한 지 얼마 안 됐는데 연차를 쓸 수 있나요?",
    category: "노동권·복리후생",
    iconName: "Calendar",
    description: "근로기준법 제60조 기준 1년 미만 연차 발생 규칙"
  },
  {
    num: 4,
    label: "수습기간 4대보험",
    question: "수습기간에도 4대보험에 가입되나요?",
    category: "근로계약·입사 행정",
    iconName: "ShieldCheck",
    description: "수습·시용 기간의 4대 사회보험 법적 가입 의무"
  },
  {
    num: 5,
    label: "상사 보고 & 이메일",
    question: "선배·상사에게 보고나 이메일은 어떻게 쓰는 게 좋나요?",
    category: "직장 예절·커뮤니케이션",
    iconName: "Mail",
    description: "두괄식 보고법과 비즈니스 이메일 표준 양식"
  },
  {
    num: 6,
    label: "직장 내 호칭 예절",
    question: "회사에서 호칭은 어떻게 부르는 게 맞나요?",
    category: "직장 예절·커뮤니케이션",
    iconName: "UserCheck",
    description: "직급/직책 호칭과 '님' 문화 기본 에티켓"
  }
];

export const CATEGORIES = [
  { id: "all", name: "전체 질문", icon: "Grid" },
  { id: "prep", name: "① 첫 출근 준비", icon: "Sparkles" },
  { id: "etiquette", name: "② 직장 예절·소통", icon: "MessageSquare" },
  { id: "contract", name: "③ 근로계약·입사행정", icon: "FileText" },
  { id: "rights", name: "④ 노동권·복리후생", icon: "Scale" },
  { id: "adapt", name: "⑤ 기타 회사 적응", icon: "Compass" }
];

export const CATEGORY_QUESTIONS: Record<string, string[]> = {
  prep: [
    "첫 출근날 준비물과 도착 시간은 언제쯤이 좋은가요?",
    "첫 출근인데 뭐 입고 가야 하나요?",
    "입사 첫날 자기소개는 어떻게 준비하면 좋을까요?"
  ],
  etiquette: [
    "선배·상사에게 보고나 이메일은 어떻게 쓰는 게 좋나요?",
    "회사에서 호칭은 어떻게 부르는 게 맞나요?",
    "업무 관련 질문을 상사에게 눈치 보이지 않게 물어보는 방법은?",
    "퇴근할 때 인사는 어떻게 하고 가야 하나요?"
  ],
  contract: [
    "근로계약서에서 꼭 확인해야 할 게 뭔가요?",
    "수습기간에도 4대보험에 가입되나요?",
    "수습기간 동안 급여 감액 비율 기준이 어떻게 되나요?",
    "입사 시 제출해야 하는 서류 종류와 발급처 안내"
  ],
  rights: [
    "입사한 지 얼마 안 됐는데 연차를 쓸 수 있나요?",
    "야간근무나 주말 출근 시 연장근로수당 계산법은?",
    "식대나 교통비는 비과세 혜택이 적용되나요?",
    "주휴수당 지급 조건과 기준이 궁금해요"
  ],
  adapt: [
    "회사 취업규칙은 어디서 찾아볼 수 있나요?",
    "사내 정치나 인간관계 갈등 시 대처 요령",
    "실수했을 때 상사에게 사과하고 수습하는 방법"
  ]
};

export const WHITELIST_SOURCES: WhitelistSource[] = [
  {
    name: "국가법령정보센터",
    url: "https://www.law.go.kr",
    description: "대한민국 법령, 근로기준법, 시행령 원문 조회"
  },
  {
    name: "고용노동부",
    url: "https://www.moel.go.kr",
    description: "고용노동 정책, 노동 권익 안내 및 민원 신청"
  },
  {
    name: "고용노동부 고객상담센터",
    url: "https://1350.moel.go.kr",
    phone: "1350",
    description: "국번없이 1350 — 임금, 연차, 근로계약 관련 전문 전화 상담"
  },
  {
    name: "최저임금위원회",
    url: "https://www.minimumwage.go.kr",
    description: "연도별 최저임금액 및 심의 결정 고시"
  },
  {
    name: "4대사회보험 정보연계센터",
    url: "https://www.4insure.or.kr",
    description: "국민연금, 건강보험, 고용보험, 산재보험 가입 내역 조회"
  },
  {
    name: "국민연금공단",
    url: "https://www.nps.or.kr",
    phone: "1355",
    description: "국번없이 1355 — 국민연금 자격득실 및 보험료 조회"
  },
  {
    name: "국민건강보험공단",
    url: "https://www.nhis.or.kr",
    phone: "1577-1000",
    description: "1577-1000 — 건강보험 자격 확인 및 산정 안내"
  },
  {
    name: "근로복지공단",
    url: "https://www.kcomwel.or.kr",
    phone: "1588-0075",
    description: "1588-0075 — 고용·산재보험 자격 관리 및 퇴직연금"
  }
];
