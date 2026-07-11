"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type CandidateProfile = {
  status?: string;
  message?: string;
  candidate_analysis?: {
    summary?: string;
    strengths?: string[];
    focus_areas?: string[];
  };
  interview_questions?: string[];
};

type Judge = {
  name: string;
  category: string;
  score: number;
  feedback: string;
};

type EvaluationData = {
  consensus_score?: number;
  model_agreement?: number;
  final_verdict?: string;
  judges?: Judge[];
  consensus?: {
    strengths?: string[];
    improvements?: string[];
  };
};

export default function ReportPage() {
  const [questions, setQuestions] = useState<string[]>([]);
  const [candidateProfile, setCandidateProfile] =
    useState<CandidateProfile | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [evaluation, setEvaluation] =
    useState<EvaluationData | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedQuestions =
        localStorage.getItem("hiremeshQuestions");

      const storedCandidateProfile =
        localStorage.getItem("hiremeshCandidateProfile");

      const storedAnswers =
        localStorage.getItem("hiremeshAnswers");

      const storedEvaluation =
        localStorage.getItem("hiremeshEvaluation");

      if (storedQuestions) {
        const parsedQuestions = JSON.parse(storedQuestions);

        if (Array.isArray(parsedQuestions)) {
          setQuestions(parsedQuestions);
        }
      }

      if (storedCandidateProfile) {
        setCandidateProfile(
          JSON.parse(storedCandidateProfile)
        );
      }

      if (storedAnswers) {
        const parsedAnswers = JSON.parse(storedAnswers);

        if (Array.isArray(parsedAnswers)) {
          setAnswers(parsedAnswers);
        }
      }

      if (storedEvaluation) {
        setEvaluation(JSON.parse(storedEvaluation));
      }
    } catch (error) {
      console.error("Failed to load report data:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#08090d] text-white">
        <p className="text-zinc-400">
          Loading interview report...
        </p>
      </main>
    );
  }

  if (
    questions.length === 0 ||
    !candidateProfile ||
    !evaluation
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#08090d] px-6 text-white">
        <div className="text-center">
          <h1 className="text-3xl font-semibold">
            No interview report found.
          </h1>

          <p className="mt-4 text-zinc-400">
            Complete an interview first to generate your AI
            consensus report.
          </p>

          <Link
            href="/interview/setup"
            className="mt-8 inline-block rounded-lg bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500"
          >
            Start Interview
          </Link>
        </div>
      </main>
    );
  }

  const defaultJudges: Judge[] = [
    {
      name: "Technical Judge",
      category: "Technical Depth",
      score: 84,
      feedback:
        "The candidate demonstrates relevant technical experience and practical project knowledge.",
    },
    {
      name: "Communication Judge",
      category: "Clarity & Structure",
      score: 85,
      feedback:
        "The answers communicate useful experience, but stronger structure and measurable outcomes would improve the responses.",
    },
    {
      name: "Job-Fit Judge",
      category: "Role Alignment",
      score: 84,
      feedback:
        "The candidate shows good alignment with the target role and should connect project experience more directly to job requirements.",
    },
  ];

  const judges =
    evaluation.judges && evaluation.judges.length > 0
      ? evaluation.judges
      : defaultJudges;

  const strengths =
    evaluation.consensus?.strengths &&
    evaluation.consensus.strengths.length > 0
      ? evaluation.consensus.strengths
      : candidateProfile.candidate_analysis?.strengths ?? [
          "Relevant technical project experience",
          "Practical backend and AI development exposure",
          "Good alignment with the target role",
        ];

  const improvements =
    evaluation.consensus?.improvements &&
    evaluation.consensus.improvements.length > 0
      ? evaluation.consensus.improvements
      : candidateProfile.candidate_analysis?.focus_areas ?? [
          "Use the STAR method for behavioral answers",
          "Include measurable outcomes and project impact",
          "Explain technical decisions in greater depth",
        ];

  const consensusScore =
    evaluation.consensus_score ?? 84;

  const modelAgreement =
    evaluation.model_agreement ?? 99;

  const finalVerdict =
    evaluation.final_verdict ?? "Strong Potential";

  return (
    <main className="min-h-screen bg-[#08090d] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight"
        >
          Hire<span className="text-violet-500">Mesh</span>
        </Link>

        <p className="text-sm text-zinc-500">
          AI Consensus Report
        </p>
      </nav>

      <section className="mx-auto max-w-7xl px-8 pb-24 pt-12">
        <div>
          <p className="text-sm font-medium text-violet-400">
            STEP 03 — AI CONSENSUS
          </p>

          <h1 className="mt-4 text-5xl font-semibold tracking-tight">
            Interview Report
          </h1>

          <p className="mt-5 text-lg text-zinc-400">
            Multiple AI perspectives combined into one explainable
            interview verdict.
          </p>

          {candidateProfile.status === "demo_mode" && (
            <div className="mt-8 rounded-xl border border-amber-900/50 bg-amber-950/20 px-5 py-4 text-sm text-amber-300">
              Demo Mode — AI panel results are simulated while Mesh
              API credits are unavailable.
            </div>
          )}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
            <p className="text-sm text-zinc-500">
              CONSENSUS SCORE
            </p>

            <p className="mt-6 text-6xl font-semibold text-violet-500">
              {consensusScore}
            </p>

            <p className="mt-2 text-zinc-500">
              out of 100
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
            <p className="text-sm text-zinc-500">
              MODEL AGREEMENT
            </p>

            <p className="mt-6 text-6xl font-semibold">
              {modelAgreement}%
            </p>

            <p className="mt-2 text-zinc-500">
              agreement across judges
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
            <p className="text-sm text-zinc-500">
              FINAL VERDICT
            </p>

            <p className="mt-7 text-2xl font-semibold">
              {finalVerdict}
            </p>

            <p className="mt-4 leading-7 text-zinc-500">
              Consensus-based interview readiness assessment.
            </p>
          </div>
        </div>

        <div className="mt-14">
          <p className="text-sm font-medium text-violet-400">
            INDEPENDENT EVALUATIONS
          </p>

          <h2 className="mt-3 text-3xl font-semibold">
            Meet your AI panel.
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {judges.map((judge, index) => (
              <div
                key={index}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {judge.name}
                    </h3>

                    <p className="mt-1 text-sm text-zinc-500">
                      {judge.category}
                    </p>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-violet-500 text-xl font-semibold text-violet-400">
                    {judge.score}
                  </div>
                </div>

                <p className="mt-6 leading-7 text-zinc-400">
                  {judge.feedback}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
            <p className="text-sm font-medium text-violet-400">
              STRENGTHS
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              What worked well
            </h2>

            <div className="mt-6 space-y-3">
              {strengths.map((strength, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-[#08090d] p-4"
                >
                  <span className="text-violet-400">
                    ✓
                  </span>

                  <p className="text-zinc-300">
                    {strength}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
            <p className="text-sm font-medium text-violet-400">
              IMPROVEMENTS
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              What to work on
            </h2>

            <div className="mt-6 space-y-3">
              {improvements.map((improvement, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-[#08090d] p-4"
                >
                  <span className="text-violet-400">
                    →
                  </span>

                  <p className="text-zinc-300">
                    {improvement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
          <p className="text-sm font-medium text-violet-400">
            CANDIDATE CONTEXT
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            Candidate Summary
          </h2>

          <p className="mt-5 max-w-4xl leading-7 text-zinc-400">
            {candidateProfile.candidate_analysis?.summary ??
              "No candidate summary available."}
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-medium text-violet-400">
                INTERVIEW TRANSCRIPT
              </p>

              <h2 className="mt-3 text-2xl font-semibold">
                Candidate Responses
              </h2>
            </div>

            <p className="text-sm text-zinc-500">
              {answers.length} responses
            </p>
          </div>

          <div className="mt-8 space-y-4">
            {questions.map((question, index) => (
              <div
                key={index}
                className="rounded-xl border border-zinc-800 bg-[#08090d] p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-950 text-sm font-medium text-violet-400">
                    {index + 1}
                  </span>

                  <p className="font-medium">
                    {question}
                  </p>
                </div>

                <p className="mt-5 max-w-5xl whitespace-pre-wrap leading-7 text-zinc-400">
                  {answers[index] ||
                    "No response available."}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm text-zinc-500 transition hover:text-white"
          >
            ← Back to Home
          </Link>

          <Link
            href="/interview/setup"
            className="rounded-lg bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500"
          >
            Start New Interview →
          </Link>
        </div>
      </section>
    </main>
  );
}