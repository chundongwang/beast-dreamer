import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-8">
      <section className="w-full rounded-3xl border border-slate-200/70 bg-white/90 p-8 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/85">
        <p className="mb-3 text-sm font-medium uppercase tracking-wide text-blue-700 dark:text-blue-300">
          梦境解读器
        </p>
        <h1 className="text-4xl font-semibold text-slate-900 dark:text-slate-100">
          用象征视角，读懂你的梦。
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
          通过 3 个步骤，融合易经隐喻与现代心理学，再用你偏好的语气呈现同一核心解读。
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/onboarding"
            className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            开始解读
          </Link>
          <Link
            href="/result"
            className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            查看最近结果
          </Link>
        </div>
      </section>
    </main>
  );
}
