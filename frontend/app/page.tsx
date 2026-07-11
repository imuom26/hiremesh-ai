import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#08090d] text-white">
      {/* NAVBAR */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          Hire<span className="text-violet-500">Mesh</span>
        </Link>

        <div className="hidden items-center gap-10 text-sm text-zinc-400 md:flex">
          <a
            href="#how-it-works"
            className="transition hover:text-white"
          >
            How it works
          </a>

          <a
            href="#ai-panel"
            className="transition hover:text-white"
          >
            AI Panel
          </a>

          <a
            href="#about"
            className="transition hover:text-white"
          >
            About
          </a>
        </div>

        <a
          href="https://github.com/imuom26/hiremesh-ai"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-zinc-700 px-5 py-2 text-sm transition hover:border-violet-500 hover:text-violet-400"
        >
          GitHub
        </a>
      </nav>

      {/* HERO */}
      <section className="mx-auto flex min-h-[75vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <div className="rounded-full border border-violet-500/40 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">
          Multi-model interview intelligence
        </div>

        <h1 className="mt-10 text-5xl font-semibold tracking-tight md:text-7xl">
          One interview.
        </h1>

        <h2 className="mt-4 text-5xl font-semibold tracking-tight text-violet-500 md:text-7xl">
          Multiple AI perspectives.
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400">
          HireMesh uses multiple AI models to independently evaluate your
          interview performance, detect disagreements, and generate a
          consensus-based readiness report.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/interview/setup"
            className="rounded-lg bg-violet-600 px-7 py-3 font-medium transition hover:bg-violet-500"
          >
            Start Interview
          </Link>

          <a
            href="#how-it-works"
            className="rounded-lg border border-zinc-700 px-7 py-3 font-medium transition hover:border-violet-500 hover:text-violet-400"
          >
            See how it works
          </a>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-10 mx-auto max-w-7xl px-6 py-24"
      >
        <div className="mb-12">
          <p className="text-sm font-medium text-violet-400">
            HOW IT WORKS
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight">
            From resume to interview intelligence.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
            HireMesh transforms your resume and target role into a personalized
            interview and combines multiple evaluation perspectives into one
            explainable report.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 transition hover:border-violet-500/60">
            <p className="text-sm text-violet-400">01 — ANALYZE</p>

            <h3 className="mt-6 text-2xl font-medium">
              Personalized Interview
            </h3>

            <p className="mt-4 leading-7 text-zinc-500">
              Your resume and target job description are analyzed to generate
              interview questions personalized to your experience and target
              role.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 transition hover:border-violet-500/60">
            <p className="text-sm text-violet-400">02 — EVALUATE</p>

            <h3 className="mt-6 text-2xl font-medium">
              Multi-Model AI Panel
            </h3>

            <p className="mt-4 leading-7 text-zinc-500">
              Independent AI judges evaluate technical depth, communication,
              answer structure, and alignment with the target position.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 transition hover:border-violet-500/60">
            <p className="text-sm text-violet-400">03 — CONSENSUS</p>

            <h3 className="mt-6 text-2xl font-medium">
              Explainable Verdict
            </h3>

            <p className="mt-4 leading-7 text-zinc-500">
              HireMesh compares model evaluations and produces a final
              consensus score, strengths, improvements, and interview
              readiness verdict.
            </p>
          </div>
        </div>
      </section>

      {/* AI PANEL */}
      <section
        id="ai-panel"
        className="scroll-mt-10 mx-auto max-w-7xl px-6 py-24"
      >
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 md:p-12">
          <p className="text-sm font-medium text-violet-400">
            MULTIPLE PERSPECTIVES
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight">
            Meet your AI panel.
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-zinc-400">
            Instead of relying on one evaluation perspective, HireMesh
            separates interview analysis into specialized judging roles.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 p-6">
              <h3 className="text-xl font-medium">Technical Judge</h3>

              <p className="mt-2 text-sm text-violet-400">
                Technical Depth
              </p>

              <p className="mt-4 leading-7 text-zinc-500">
                Evaluates technical knowledge, project experience,
                problem-solving, and engineering decisions.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 p-6">
              <h3 className="text-xl font-medium">
                Communication Judge
              </h3>

              <p className="mt-2 text-sm text-violet-400">
                Clarity & Structure
              </p>

              <p className="mt-4 leading-7 text-zinc-500">
                Evaluates communication quality, explanation structure,
                clarity, and effectiveness of interview responses.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 p-6">
              <h3 className="text-xl font-medium">Job-Fit Judge</h3>

              <p className="mt-2 text-sm text-violet-400">
                Role Alignment
              </p>

              <p className="mt-4 leading-7 text-zinc-500">
                Evaluates how well the candidate&apos;s skills, projects, and
                experience align with the target position.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-10 mx-auto max-w-7xl px-6 py-24"
      >
        <div className="text-center">
          <p className="text-sm font-medium text-violet-400">
            ABOUT HIREMESH
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight">
            Better interview feedback through multiple perspectives.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-7 text-zinc-400">
            HireMesh is an AI interview intelligence platform designed to
            create personalized technical interviews and evaluate candidate
            responses through multiple specialized AI judging perspectives.
          </p>

          <Link
            href="/interview/setup"
            className="mt-10 inline-block rounded-lg bg-violet-600 px-7 py-3 font-medium transition hover:bg-violet-500"
          >
            Start Your Interview →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8">
          <div className="font-semibold">
            Hire<span className="text-violet-500">Mesh</span>
          </div>

          <p className="text-sm text-zinc-600">
            Multi-model AI interview intelligence.
          </p>
        </div>
      </footer>
    </main>
  );
}
