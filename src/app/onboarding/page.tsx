"use client";

import Link from "next/link";

import { MbtiGrid } from "@/components/MbtiGrid";
import { PageShell } from "@/components/PageShell";
import { ProgressHeader } from "@/components/ProgressHeader";
import { ZodiacPicker } from "@/components/ZodiacPicker";
import { useDreamStore } from "@/store/useDreamStore";

export default function OnboardingPage() {
  const { mbtiType, zodiac, setMbti, setZodiac } = useDreamStore();

  return (
    <PageShell
      title="第 1 步：人格背景"
      subtitle="按需填写。MBTI 和星座均为可选，但会影响表达风格。"
    >
      <ProgressHeader currentStep={1} />
      <MbtiGrid value={mbtiType} onChange={setMbti} />
      <ZodiacPicker value={zodiac} onChange={setZodiac} />

      <div className="flex justify-end">
        <Link
          href="/dream"
          className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          继续填写梦境
        </Link>
      </div>
    </PageShell>
  );
}
