"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type CandidateAnalysis = {
  summary?: string;
  strengths?: string[];
  focus_areas?: string[];
};

type CandidateProfile = {
  status?: string;
  message?: string;
  candidate_analysis?: CandidateAnalysis;
  interview_questions?: string[];
};

export default function InterviewPage() {
  const router = useRouter();

  const [questions, setQuestions] = useState<string[]>([]);
  const [candidateProfile, setCandidateProfile] =
    useState<CandidateProfile | null>(null);

  const [answers, setAnswers] = useState<string[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const storedQuestions =
        localStorage.getItem("hiremeshQuestions");

      const storedCandidateProfile =
        localStorage.getItem("hiremeshCandidateProfile");

      const storedAnswers =
        localStorage.getItem("hiremeshAnswers");

      if (storedQuestions) {
        const parsedQuestions = JSON.parse(storedQuestions);

        if (Array.isArray(parsedQuestions)) {
          setQuestions(parsedQuestions);

          if (storedAnswers) {
            const parsedAnswers = JSON.parse(storedAnswers);

            if (
              Array.isArray(parsedAnswers) &&
              parsedAnswers.length === parsedQuestions.length
            ) {
              setAnswers(parsedAnswers);
            } else {
              setAnswers(
                new Array(parsedQuestions.length).fill("")
              );
            }
          } else {
            setAnswers(
              new Array(parsedQuestions.length).fill("")
            );
          }
        }
      }

      if (storedCandidateProfile) {
        const parsedCandidateProfile = JSON.parse(
          storedCandidateProfile
        );

        setCandidateProfile(parsedCandidateProfile);
      }
    } catch (error) {
      console.error("Failed to load interview data:", error);

      setError("Failed to load the interview.");
    } finally {
      setIsLoaded(true);
    }
  }, []);

  function handleAnswerChange(value: string) {
    const updatedAnswers = [...answers];

    updatedAnswers[currentQuestion] = value;

    setAnswers(updatedAnswers);

    localStorage.setItem(
      "hiremeshAnswers",
      JSON.stringify(updatedAnswers)
    );
  }

  function handleNext() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
    }
  }

  function handlePrevious() {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  }

  async function handleFinishInterview() {
    try {
      setError("");
      setIsSubmitting(true);

      localStorage.setItem(
        "hiremeshAnswers",
        JSON.stringify(answers)
      );

      const response = await fetch(
        "http://127.0.0.1:8000/evaluation/analyze",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            questions: questions,
            answers: answers,
            candidate_profile: candidateProfile ?? {},
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();

        throw new Error(
          `Evaluation failed: ${response.status} ${errorText}`
        );
      }

      const evaluationData = await response.json();

      console.log("Evaluation result:", evaluationData);

      localStorage.setItem(
        "hiremeshEvaluation",
        JSON.stringify(evaluationData)
      );

      router.push("/report");
    } catch (error) {
      console.error("Failed to evaluate interview:", error);

      setError(
        "Failed to generate the interview report. Make sure the FastAPI backend is running."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#08090d] text-white">
        <p className="text-zinc-400">
          Loading interview...
        </p>
      </main>
    );
  }

  if (questions.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#08090d] px-6 text-white">
        <div className="text-center">
          <h1 className="text-3xl font-semibold">
            No interview questions found.
          </h1>

          <p className="mt-4 text-zinc-400">
            Upload your resume and generate an interview first.
          </p>

          <Link
            href="/interview/setup"
            className="mt-8 inline-block rounded-lg bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500"
          >
            Go to Interview Setup
          </Link>
        </div>
      </main>
    );
  }

  const answeredQuestions = answers.filter(
    (answer) => answer.trim().length > 0
  ).length;

  const progress =
    ((currentQuestion + 1) / questions.length) * 100;

  const currentAnswer = answers[currentQuestion] ?? "";

  const allQuestionsAnswered = answers.every(
    (answer) => answer.trim().length > 0
  );

  return (
    <main className="min-h-screen bg-[#08090d] text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight"
        >
          Hire<span className="text-violet-500">Mesh</span>
        </Link>

        <p className="text-sm text-zinc-500">
          AI Interview Session
        </p>
      </nav>

      <section className="mx-auto max-w-4xl px-6 pb-24 pt-12">
        <div>
          <p className="text-sm font-medium text-violet-400">
            STEP 02 — INTERVIEW
          </p>

          <div className="mt-4 flex items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight">
                Your personalized interview.
              </h1>

              <p className="mt-4 text-zinc-400">
                Answer each question based on your experience and
                projects.
              </p>
            </div>

            <p className="shrink-0 text-sm text-zinc-500">
              {answeredQuestions} / {questions.length} answered
            </p>
          </div>
        </div>

        <div className="mt-10">
          <div className="h-1.5 overflow-hidden rounded-full bg-zinc-900">
            <div
              className="h-full rounded-full bg-violet-600 transition-all duration-300"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          <div className="mt-3 flex justify-between text-sm text-zinc-500">
            <span>
              Question {currentQuestion + 1} of{" "}
              {questions.length}
            </span>

            <span>{Math.round(progress)}% complete</span>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
          <p className="text-sm font-medium text-violet-400">
            QUESTION{" "}
            {String(currentQuestion + 1).padStart(2, "0")}
          </p>

          <h2 className="mt-5 text-2xl font-semibold leading-9">
            {questions[currentQuestion]}
          </h2>

          <div className="mt-8">
            <label
              htmlFor="answer"
              className="block text-sm font-medium text-zinc-300"
            >
              Your Answer
            </label>

            <textarea
              id="answer"
              rows={10}
              value={currentAnswer}
              onChange={(event) =>
                handleAnswerChange(event.target.value)
              }
              placeholder="Type your answer here..."
              className="mt-3 w-full resize-none rounded-xl border border-zinc-800 bg-[#08090d] p-5 leading-7 text-white outline-none placeholder:text-zinc-600 focus:border-violet-500"
            />

            <p className="mt-3 text-right text-sm text-zinc-600">
              {currentAnswer.length} characters
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-900/50 bg-red-950/20 px-5 py-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentQuestion === 0 || isSubmitting}
            className="rounded-lg border border-zinc-800 px-6 py-3 text-sm font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            ← Previous
          </button>

          {currentQuestion < questions.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={!currentAnswer.trim()}
              className="rounded-lg bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next Question →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinishInterview}
              disabled={
                !allQuestionsAnswered || isSubmitting
              }
              className="rounded-lg bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isSubmitting
                ? "Analyzing Interview..."
                : "Finish Interview →"}
            </button>
          )}
        </div>

        <div className="mt-12 flex justify-center gap-3">
          {questions.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentQuestion(index)}
              disabled={isSubmitting}
              className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm transition ${
                index === currentQuestion
                  ? "border-violet-500 bg-violet-600 text-white"
                  : answers[index]?.trim()
                    ? "border-violet-900 bg-violet-950 text-violet-400"
                    : "border-zinc-800 text-zinc-500 hover:border-zinc-600"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/interview/setup"
            className="text-sm text-zinc-600 transition hover:text-zinc-400"
          >
            ← Return to Interview Setup
          </Link>
        </div>
      </section>
    </main>
  );
}
