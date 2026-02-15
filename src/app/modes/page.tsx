"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { PageShell } from "@/components/PageShell";
import { ProgressHeader } from "@/components/ProgressHeader";
import { ToneCard } from "@/components/ToneCard";
import { useDreamStore } from "@/store/useDreamStore";
import type { InterpretationResult, Tone } from "@/types/dream";

const tones: Tone[] = ["bestie", "mom", "brutal"];

export default function ModesPage() {
  const router = useRouter();
  const { mbtiType, zodiac, dreamText, tone, setTone, setLastResult } = useDreamStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = Boolean(dreamText.trim()) && !isLoading;

  const handleInterpret = async () => {
    if (!dreamText.trim()) {
      setError("请先输入梦境内容，再选择语气。");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mbtiType, zodiac, dreamText, tone }),
      });

      if (!response.ok) {
        throw new Error("当前无法完成解读，请稍后再试。");
      }

      const result = (await response.json()) as InterpretationResult;
      setLastResult(result);
      router.push("/result");
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : "发生未知错误，请重试。";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageShell
      title="第 3 步：选择解读语气"
      subtitle="核心含义不变，语气仅改变表达方式。"
    >
      <ProgressHeader currentStep={3} />

      <div className="space-y-3">
        {tones.map((item) => (
          <ToneCard key={item} tone={item} selected={item === tone} onSelect={setTone} />
        ))}
      </div>

      {error ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300">
          {error}
        </p>
      ) : null}

      <div className="flex items-center justify-between">
        <Link
          href="/dream"
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          返回
        </Link>
        <button
          type="button"
          onClick={handleInterpret}
          disabled={!canSubmit}
          className={`rounded-full px-5 py-2.5 text-sm font-semibold text-white transition ${
            canSubmit
              ? "bg-blue-600 hover:bg-blue-700"
              : "cursor-not-allowed bg-slate-300 dark:bg-slate-700"
          }`}
        >
          {isLoading ? "解读中..." : "查看解读"}
        </button>
      </div>
    </PageShell>
  );
}
