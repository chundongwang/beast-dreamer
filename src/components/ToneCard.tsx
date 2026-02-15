import type { Tone } from "@/types/dream";

type ToneCardProps = {
  tone: Tone;
  selected: boolean;
  onSelect: (tone: Tone) => void;
};

const toneContent: Record<Tone, { title: string; description: string }> = {
  bestie: {
    title: "闺蜜语气",
    description: "温暖、活泼，并充分共情你的感受。",
  },
  mom: {
    title: "妈妈语气",
    description: "关怀、务实、带有保护感和温和建议。",
  },
  brutal: {
    title: "直言语气",
    description: "直接不拐弯，少糖分，更聚焦真实核心。",
  },
};

export function ToneCard({ tone, selected, onSelect }: ToneCardProps) {
  const content = toneContent[tone];

  return (
    <button
      type="button"
      onClick={() => onSelect(tone)}
      className={`w-full rounded-2xl border p-4 text-left transition ${
        selected
          ? "border-blue-400 bg-blue-50 shadow-sm dark:border-blue-500 dark:bg-blue-950/35"
          : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-500"
      }`}
    >
      <p className="mb-1 text-lg font-semibold text-slate-800 dark:text-slate-100">
        {content.title}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">{content.description}</p>
    </button>
  );
}
