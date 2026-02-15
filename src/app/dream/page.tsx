"use client";

import Link from "next/link";

import { DreamInput } from "@/components/DreamInput";
import { PageShell } from "@/components/PageShell";
import { ProgressHeader } from "@/components/ProgressHeader";
import { useDreamStore } from "@/store/useDreamStore";

export default function DreamPage() {
  const { dreamText, setDreamText } = useDreamStore();

  return (
    <PageShell
      title="第 2 步：描述你的梦"
      subtitle="可输入文字或语音。尽量包含片段、画面、情绪与重复出现的意象。"
    >
      <ProgressHeader currentStep={2} />
      <DreamInput value={dreamText} onChange={setDreamText} />

      <div className="flex items-center justify-between">
        <Link
          href="/onboarding"
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          返回
        </Link>
        <Link
          href="/modes"
          className={`rounded-full px-5 py-2.5 text-sm font-semibold text-white transition ${
            dreamText.trim()
              ? "bg-blue-600 hover:bg-blue-700"
              : "pointer-events-none bg-slate-300 dark:bg-slate-700"
          }`}
        >
          选择语气
        </Link>
      </div>
    </PageShell>
  );
}
