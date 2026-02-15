import { NextResponse } from "next/server";

import type { InterpretationResult, Tone } from "@/types/dream";

type InterpretPayload = {
  mbtiType?: string;
  zodiac?: string;
  dreamText?: string;
  tone?: Tone;
};

const hexagramThemes = [
  "水雷屯之象，指向一种在混沌中开局的过渡期。",
  "山泽损之意，提醒你先收敛再行动。",
  "风火家人之势，意味着在沟通中获得清晰。",
  "地天泰之机，暗示耐心会带来顺势而行。",
];

const psychologicalFrames = [
  "一种在“控制”与“放手”之间的原型张力",
  "一种在不确定中不断寻求确定性的认知循环",
  "一次对你已隐约感知到变化的情绪预演",
  "一场关于“身份认同”与“适应变化”的象征性协商",
];

function deterministicIndex(input: string, modulo: number) {
  const score = Array.from(input).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return score % modulo;
}

function tonePrefix(tone: Tone) {
  switch (tone) {
    case "bestie":
      return "闺蜜版：";
    case "mom":
      return "妈妈版：";
    case "brutal":
      return "直言版：";
    default:
      return "解读：";
  }
}

function toneLabel(tone: Tone) {
  switch (tone) {
    case "bestie":
      return "闺蜜语气";
    case "mom":
      return "妈妈语气";
    case "brutal":
      return "直言语气";
    default:
      return "默认语气";
  }
}

function createInterpretation({
  mbtiType,
  zodiac,
  dreamText,
  tone,
}: Required<Pick<InterpretPayload, "dreamText" | "tone">> &
  Pick<InterpretPayload, "mbtiType" | "zodiac">): InterpretationResult {
  const inputSignature = `${dreamText}|${mbtiType ?? ""}|${zodiac ?? ""}|${tone}`;
  const theme = hexagramThemes[deterministicIndex(inputSignature, hexagramThemes.length)];
  const frame =
    psychologicalFrames[
      deterministicIndex(inputSignature + "psych", psychologicalFrames.length)
    ];

  const contextBits = [
    mbtiType ? `MBTI ${mbtiType}` : null,
    zodiac ? `星座 ${zodiac}` : null,
  ].filter(Boolean);

  const contextLine =
    contextBits.length > 0
      ? `参考信息：${contextBits.join(" | ")}。`
      : "参考信息：仅使用梦境叙事。";

  return {
    title: `${tonePrefix(tone)}你的梦呈现出“转化”主题`,
    sections: [
      {
        heading: "易经象征解读",
        content: `${theme} 梦中反复出现的意象（“${dreamText.slice(0, 80)}${dreamText.length > 80 ? "..." : ""}”）显示你正从迷惘走向更有方向感的状态。`,
      },
      {
        heading: "心理学洞察",
        content: `这些画面反映出${frame}。${contextLine} 这个梦像是在把尚未整合的情绪，慢慢组织成更清晰的自我叙事。`,
      },
      {
        heading: "可执行反思",
        content: `写下一个梦中符号，并对应你本周一个现实决策。行动保持小而具体，同时与你选择的语气（${toneLabel(tone)}）一致。`,
      },
    ],
  };
}

export async function POST(request: Request) {
  const body = (await request.json()) as InterpretPayload;
  const dreamText = body.dreamText?.trim();
  const tone = body.tone ?? "bestie";

  if (!dreamText) {
    return NextResponse.json(
      { error: "dreamText 为必填项" },
      {
        status: 400,
      },
    );
  }

  const result = createInterpretation({
    mbtiType: body.mbtiType?.trim() || undefined,
    zodiac: body.zodiac?.trim() || undefined,
    dreamText,
    tone,
  });

  return NextResponse.json(result);
}
