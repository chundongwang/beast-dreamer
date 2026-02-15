const MBTI_TYPES = [
  "INTJ",
  "INTP",
  "ENTJ",
  "ENTP",
  "INFJ",
  "INFP",
  "ENFJ",
  "ENFP",
  "ISTJ",
  "ISFJ",
  "ESTJ",
  "ESFJ",
  "ISTP",
  "ISFP",
  "ESTP",
  "ESFP",
] as const;

type MbtiGridProps = {
  value?: string;
  onChange: (mbti?: string) => void;
};

export function MbtiGrid({ value, onChange }: MbtiGridProps) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">MBTI（可选）</h2>
        {value ? (
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="text-xs font-medium text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200"
          >
            清除
          </button>
        ) : null}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {MBTI_TYPES.map((type) => {
          const selected = type === value;
          return (
            <button
              key={type}
              type="button"
              onClick={() => onChange(type)}
              className={`rounded-xl border px-3 py-2 text-sm font-medium transition ${
                selected
                  ? "border-blue-400 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500"
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>
    </section>
  );
}
