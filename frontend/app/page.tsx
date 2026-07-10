export default function Home() {
  return (
    <main className="min-h-screen bg-[#08090d] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="text-xl font-semibold tracking-tight">
          Hire<span className="text-violet-500">Mesh</span>
        </div>

        <div className="flex items-center gap-8 text-sm text-zinc-400">
          <span>How it works</span>
          <span>AI Panel</span>
          <span>About</span>
        </div>

        <button className="rounded-lg border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-900">
          GitHub
        </button>
      </nav>

      <section className="mx-auto flex max-w-5xl flex-col items-center px-6 pb-24 pt-28 text-center">
        <div className="mb-6 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
          Multi-model interview intelligence
        </div>

        <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
          One interview.
          <br />
          <span className="text-violet-500">
            Multiple AI perspectives.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400">
          HireMesh uses multiple AI models to independently evaluate your
          interview performance, detect disagreements, and generate a
          consensus-based readiness report.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-lg bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500">
            Start Interview
          </button>

          <button className="rounded-lg border border-zinc-700 px-6 py-3 font-medium text-zinc-300 transition hover:bg-zinc-900">
            See how it works
          </button>
        </div>

        <div className="mt-24 grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-left">
            <p className="text-sm text-violet-400">01 — ANALYZE</p>
            <h2 className="mt-4 text-xl font-medium">
              Personalized Interview
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-500">
              Your resume and target role shape every interview question.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-left">
            <p className="text-sm text-violet-400">02 — EVALUATE</p>
            <h2 className="mt-4 text-xl font-medium">
              Multi-Model AI Panel
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-500">
              Independent AI judges evaluate technical depth, communication,
              and job fit.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-left">
            <p className="text-sm text-violet-400">03 — CONSENSUS</p>
            <h2 className="mt-4 text-xl font-medium">
              Explainable Verdict
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-500">
              Compare model agreement, disagreements, strengths, and areas for
              improvement.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
