type ProgressHeaderProps = {
  currentStep: 1 | 2 | 3;
};

const steps = [
  { step: 1, label: "人格背景" },
  { step: 2, label: "梦境内容" },
  { step: 3, label: "解读语气" },
] as const;

export function ProgressHeader({ currentStep }: ProgressHeaderProps) {
  return (
    <header className="mb-8">
      <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">第 {currentStep} 步 / 共 3 步</p>
      <div className="grid grid-cols-3 gap-2">
        {steps.map(({ step, label }) => {
          const active = step === currentStep;
          const completed = step < currentStep;

          return (
            <div key={step} className="space-y-1">
              <div
                className={`h-2 rounded-full transition ${
                  active || completed
                    ? "bg-blue-600 dark:bg-blue-500"
                    : "bg-slate-200 dark:bg-slate-700"
                }`}
              />
              <p
                className={`text-xs ${
                  active || completed
                    ? "text-slate-800 dark:text-slate-200"
                    : "text-slate-400 dark:text-slate-500"
                }`}
              >
                {label}
              </p>
            </div>
          );
        })}
      </div>
    </header>
  );
}
