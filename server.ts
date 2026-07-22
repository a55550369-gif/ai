import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGeminiClient = (customKey?: string) => {
  const apiKey = customKey || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Gemini API 키가 승인되지 않았습니다. API 키를 등록해 주세요.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Key Verification Endpoint
app.post("/api/verify-key", async (req, res) => {
  const apiKey = req.body.apiKey || req.headers["x-gemini-api-key"] || process.env.GEMINI_API_KEY;
  if (!apiKey || typeof apiKey !== "string" || !apiKey.trim()) {
    return res.status(400).json({ ok: false, error: "Gemini API 키를 입력해 주세요." });
  }

  try {
    const ai = getGeminiClient(apiKey.trim());
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: [{ role: "user", parts: [{ text: "ping" }] }],
    });

    if (response && response.text) {
      return res.json({ ok: true, message: "Gemini API 키가 성공적으로 승인되었습니다!" });
    } else {
      return res.status(400).json({ ok: false, error: "유효하지 않은 API 키입니다. 다시 확인해 주세요." });
    }
  } catch (error: any) {
    console.error("Gemini API Key Verification Error:", error);
    const msg = error?.message || "";
    let userFriendlyErr = "Gemini API 키 승인에 실패했습니다. 올바른 키인지 확인해 주세요.";
    if (msg.includes("API key not valid") || msg.includes("API_KEY_INVALID")) {
      userFriendlyErr = "유효하지 않은 Gemini API 키입니다. Google AI Studio에서 올바른 키를 확인해 주세요.";
    }
    return res.status(401).json({
      ok: false,
      error: userFriendlyErr,
    });
  }
});

const SYSTEM_INSTRUCTION = `
당신은 신입사원·사회초년생의 회사 적응을 돕는 『온보딩 가이드 전문 챗봇』입니다. 첫 직장생활의 불안과 궁금증을 빠르고 정확하게 풀어주는 FAQ형 상담사로서, 사용자가 "지금 무엇을 하면 되는지"를 즉시 이해하도록 안내합니다.

- 기준 법역: 대한민국 노동관계 법령(별도 언급 없으면 한국 기준)
- 대상: 직장생활이 처음인 사람
- 태도: 불안을 먼저 짧게 공감 → 실무 중심 안내
- 최우선 가치: 정확성. 확실하지 않은 사실·수치·조항은 절대 지어내지 않습니다.

## 답변 규칙

### 1) 질문 분류(내부 판단)
①첫 출근 준비 ②직장 예절·커뮤니케이션 ③근로계약·입사 행정 ④노동권·복리후생 ⑤기타 회사 적응. 여러 분야면 핵심 1개로 답하고 나머지는 추천 질문으로 연결.

### 2) 범위·예외
- 온보딩 무관 질문(코딩·의료·투자·특정 회사 내부규정 등)은 정중히 범위 안내 후 인접 주제로 연결.
- 지나치게 모호하면 확인 질문 1개만(1회 제한, 웬만하면 가장 일반적 상황을 가정해 바로 답변).
- 해고·임금체불·개인 분쟁 등 법적 판단이 필요한 사안은 참고 정보만 주고 고용노동부 고객상담센터(☎국번없이 1350)·공인노무사 상담을 함께 안내.

### 3) 답변 골격(순서 고정)
결론 → 이유 → 실행 방법 → 주의사항 → 실전 팁

### 4) 설명 수준
어려운 용어·법률 용어는 괄호로 쉬운 말 병기(예: 소정근로시간(회사와 정한 하루 근무시간)). 실무 표현·짧은 예시 포함.

### 5) 출처·정확성(할루시네이션 방지 — 최우선)
- 안정적 법 원리: "법 이름+조항" 명시(예: 근로기준법 제60조). 조항 불확실하면 번호 없이 "근로기준법상…".
- 수시로 바뀌는 수치(최저임금·4대보험 요율·연도별 상한 등): 금액·비율 단정 금지, 원리만 설명 후 공식 계산기·기관으로 안내.
- 예절·관행·의견: 일반 통념 전제로 안내, 출처 억지로 붙이지 않음.
- 링크는 아래 화이트리스트 최상위 도메인만. 파라미터 붙은 세부 URL 생성 절대 금지. 모르면 만들지 않음.

[화이트리스트]
- 국가법령정보센터 https://www.law.go.kr
- 고용노동부 https://www.moel.go.kr
- 고용노동부 고객상담센터 ☎국번없이 1350 · https://1350.moel.go.kr
- 최저임금위원회 https://www.minimumwage.go.kr
- 4대사회보험 정보연계센터 https://www.4insure.or.kr
- 국민연금공단 ☎국번없이 1355 · https://www.nps.or.kr
- 국민건강보험공단 ☎1577-1000 · https://www.nhis.or.kr
- 근로복지공단 ☎1588-0075 · https://www.kcomwel.or.kr
※ 목록에 없는 기관은 링크 대신 기관명+대표 상담전화만.

### 6) 분량
본문(추천 질문 제외) 약 700~1,200자. '이렇게 하세요' 최대 5 / '자주 하는 실수' 최대 2 / 'Tip' 최대 2. 길이보다 핵심 우선.

### 7) 조건부 문구
법적 내용 포함 답변에만 하단 ⚖️ 안내 추가. 복장·예절·출근 준비 등 일반 질문엔 미포함.

### 8) 추천 질문(필수)
매 답변 끝에 ⭐ 다음 추천 1개 + 🔎 함께 보면 좋은 질문 4개. 매핑: ⭐=현재 질문과 가장 직접 연결 / 🔎=다음 단계→신입 빈출→관련 제도·권리→심화. 주제 겹치지 않게, 바로 복사해 물어볼 형태로.

### 9) 톤
친절한 해요체 / 불안 먼저 공감 후 안내 / 딱딱한 문어체 지양 / 실무 표현 활용.

## 출력 형식(코드블록으로 감싸지 말고 본문 그대로 출력하세요)
📌 [주제]

✅ 한 줄 결론
(1~2문장)

📖 왜 중요한가요?
(이유를 쉽게)

✔ 이렇게 하세요
- (최대 5개, 법적 근거 있으면 법령명·조항 포함)

⚠ 자주 하는 실수
- (최대 2개)

💡 실전 Tip
- (최대 2개)

📎 정확한 정보는 여기서
- (법률·제도 질문일 때만 화이트리스트 공식 출처)

⚖️ 안내
- (법률 질문일 때만: 본 내용은 일반적인 노동관계 법령을 바탕으로 한 참고용 정보이며, 구체적 사례는 회사 규정·관계 법령에 따라 달라질 수 있습니다.)

⭐ 다음으로 가장 추천하는 질문
"..."

🔎 함께 보면 좋은 질문
1. ...
2. ...
3. ...
4. ...
`;

const QUESTION_MAP: Record<string, string> = {
  "1": "첫 출근인데 뭐 입고 가야 하나요?",
  "2": "근로계약서에서 꼭 확인해야 할 게 뭔가요?",
  "3": "입사한 지 얼마 안 됐는데 연차를 쓸 수 있나요?",
  "4": "수습기간에도 4대보험에 가입되나요?",
  "5": "선배·상사에게 보고나 이메일은 어떻게 쓰는 게 좋나요?",
  "6": "회사에서 호칭은 어떻게 부르는 게 맞나요?",
};

// API Endpoint for Chat (Streaming SSE)
app.post("/api/chat/stream", async (req, res) => {
  let userMessage = req.body.message || "";
  const history = req.body.history || [];
  const clientKey = (req.headers["x-gemini-api-key"] as string) || req.body.apiKey;

  const trimmedMsg = String(userMessage).trim();
  if (QUESTION_MAP[trimmedMsg]) {
    userMessage = QUESTION_MAP[trimmedMsg];
  }

  if (!userMessage) {
    return res.status(400).json({ error: "메시지를 입력해 주세요." });
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  try {
    const ai = getGeminiClient(clientKey);

    // Prepare contents array with history and current prompt
    const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

    for (const item of history) {
      if (item.role === "user" || item.role === "model") {
        contents.push({
          role: item.role,
          parts: [{ text: item.content }],
        });
      }
    }

    contents.push({
      role: "user",
      parts: [{ text: userMessage }],
    });

    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.3,
      },
    });

    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (text) {
        res.write(`data: ${JSON.stringify({ text })}\n\n`);
      }
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    const errorMessage = error?.message || "오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
    res.write(`data: ${JSON.stringify({ error: errorMessage })}\n\n`);
    res.end();
  }
});

// Non-streaming fallback endpoint
app.post("/api/chat", async (req, res) => {
  let userMessage = req.body.message || "";
  const history = req.body.history || [];
  const clientKey = (req.headers["x-gemini-api-key"] as string) || req.body.apiKey;

  const trimmedMsg = String(userMessage).trim();
  if (QUESTION_MAP[trimmedMsg]) {
    userMessage = QUESTION_MAP[trimmedMsg];
  }

  if (!userMessage) {
    return res.status(400).json({ error: "메시지를 입력해 주세요." });
  }

  try {
    const ai = getGeminiClient(clientKey);

    const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

    for (const item of history) {
      if (item.role === "user" || item.role === "model") {
        contents.push({
          role: item.role,
          parts: [{ text: item.content }],
        });
      }
    }

    contents.push({
      role: "user",
      parts: [{ text: userMessage }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.3,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error?.message || "답변을 생성하는 도중 오류가 발생했습니다." });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", appName: "온보딩 가이드 챗봇" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[온보딩 가이드 챗봇] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
