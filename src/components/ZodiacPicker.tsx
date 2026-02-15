const ZODIAC_SIGNS = [
  "白羊座",
  "金牛座",
  "双子座",
  "巨蟹座",
  "狮子座",
  "处女座",
  "天秤座",
  "天蝎座",
  "射手座",
  "摩羯座",
  "水瓶座",
  "双鱼座",
] as const;

type ZodiacPickerProps = {
  value?: string;
  onChange: (zodiac?: string) => void;
};

export function ZodiacPicker({ value, onChange }: ZodiacPickerProps) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">星座（可选）</h2>
      <div className="flex flex-wrap gap-2">
        {ZODIAC_SIGNS.map((sign) => {
          const selected = sign === value;
          return (
            <button
              key={sign}
              type="button"
              onClick={() => onChange(selected ? undefined : sign)}
              className={`rounded-full border px-3 py-1.5 text-sm transition ${
                selected
                  ? "border-blue-400 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500"
              }`}
            >
              {sign}
            </button>
          );
        })}
      </div>
    </section>
  );
}
