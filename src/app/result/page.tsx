"use client";

import Link from "next/link";

import { PageShell } from "@/components/PageShell";
import { ResultPanel } from "@/components/ResultPanel";
import { ToneCard } from "@/components/ToneCard";
import { useDreamStore } from "@/store/useDreamStore";
import type { Tone } from "@/types/dream";

const tones: Tone[] = ["bestie", "mom", "brutal"];

export default function ResultPage() {
  const { tone, setTone, lastResult, dreamText } = useDreamStore();

  if (!lastResult) {
    return (
      <PageShell
        title="还没有解读结果"
        subtitle="完成流程后即可生成你的第一份解读。"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          {dreamText.trim()
            ? "你已经填写了梦境内容。选择语气后即可生成结果。"
            : "请从第一步开始填写梦境背景。"}
        </div>
        <div className="flex gap-3">
          <Link
            href="/onboarding"
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            开始流程
          </Link>
          <Link
            href="/modes"
            className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            前往语气选择
          </Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      title="你的梦境解读"
      subtitle="可切换不同语气，查看同一核心含义的不同表达。"
    >
      <ResultPanel result={lastResult} />

      <section className="space-y-3">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">试试其他语气</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {tones.map((item) => (
            <ToneCard key={item} tone={item} selected={item === tone} onSelect={setTone} />
          ))}
        </div>
        <Link
          href="/modes"
          className="inline-flex rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          用所选语气重新解读
        </Link>
      </section>
    </PageShell>
  );
}
