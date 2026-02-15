import type { ReactNode } from "react";

type PageShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-start px-4 py-8">
      <section className="w-full rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/85">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{title}</h1>
        {subtitle ? (
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
        ) : null}
        <div className="mt-6 space-y-6">{children}</div>
      </section>
    </main>
  );
}
