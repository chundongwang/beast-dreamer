import type { InterpretationResult } from "@/types/dream";

type ResultPanelProps = {
  result: InterpretationResult;
};

export function ResultPanel({ result }: ResultPanelProps) {
  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-700/60 dark:bg-blue-950/30">
        <h2 className="text-xl font-semibold text-blue-900 dark:text-blue-200">{result.title}</h2>
      </div>

      {result.sections.map((section) => (
        <article
          key={section.heading}
          className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
        >
          <h3 className="mb-2 text-base font-semibold text-slate-800 dark:text-slate-100">
            {section.heading}
          </h3>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{section.content}</p>
        </article>
      ))}
    </section>
  );
}
