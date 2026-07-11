"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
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

type ResumeAnalysisResponse = {
  filename?: string;
  resume_characters?: number;
  candidate_profile?: CandidateProfile;
};

export default function InterviewSetupPage() {
  const router = useRouter();

  const [resume, setResume] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!resume) {
      setError("Please upload your resume.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter the target job description.");
      return;
    }

    try {
      setIsLoading(true);

      const formData = new FormData();

      formData.append("file", resume);
      formData.append("job_description", jobDescription);

      const response = await fetch(
        "http://127.0.0.1:8000/resume/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const data: ResumeAnalysisResponse = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.candidate_profile?.message ||
            "Failed to analyze resume."
        );
      }

      console.log("BACKEND RESPONSE:", data);

      const candidateProfile = data.candidate_profile;

      const questions =
        candidateProfile?.interview_questions || [];

      if (!questions.length) {
        console.error(
          "No interview questions found in backend response:",
          data
        );

        throw new Error(
          "The backend did not return interview questions."
        );
      }

      /*
        Clear previous interview data first.
        This prevents old/stale interview results
        from appearing in a new interview.
      */

      localStorage.removeItem("hiremeshQuestions");
      localStorage.removeItem("hiremeshCandidateProfile");
      localStorage.removeItem("hiremeshJobDescription");
      localStorage.removeItem("hiremeshAnswers");
      localStorage.removeItem("hiremeshEvaluation");

      /*
        Save the new interview information.
      */

      localStorage.setItem(
        "hiremeshQuestions",
        JSON.stringify(questions)
      );

      localStorage.setItem(
        "hiremeshCandidateProfile",
        JSON.stringify(candidateProfile)
      );

      localStorage.setItem(
        "hiremeshJobDescription",
        jobDescription
      );

      console.log("QUESTIONS SAVED:", questions);

      /*
        Go to the interview page only after
        everything has successfully been saved.
      */

      router.push("/interview");
    } catch (error) {
      console.error("INTERVIEW SETUP ERROR:", error);

      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#08090d] text-white">
      {/* NAVBAR */}

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight"
        >
          Hire<span className="text-violet-500">Mesh</span>
        </Link>

        <div className="text-sm text-zinc-500">
          Interview Setup
        </div>
      </nav>

      {/* PAGE CONTENT */}

      <section className="mx-auto max-w-3xl px-6 pb-24 pt-16">
        {/* HEADER */}

        <div className="mb-10">
          <p className="text-sm font-medium text-violet-400">
            STEP 01 — CANDIDATE CONTEXT
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            Build your personalized interview.
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
            Give the AI panel context about your experience and
            target role. HireMesh will use this information to
            generate personalized interview questions.
          </p>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* RESUME UPLOAD */}

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <label
              htmlFor="resume"
              className="block text-lg font-medium"
            >
              Upload your resume
            </label>

            <p className="mt-2 text-sm text-zinc-500">
              Upload your CV so the AI panel can understand your
              experience, skills, and projects.
            </p>

            <input
              id="resume"
              type="file"
              accept=".pdf"
              onChange={(event) => {
                const selectedFile =
                  event.target.files?.[0] || null;

                setResume(selectedFile);
                setError("");
              }}
              className="mt-6 block w-full rounded-lg border border-zinc-800 bg-[#08090d] p-3 text-sm text-zinc-400 file:mr-4 file:rounded-md file:border-0 file:bg-violet-600 file:px-4 file:py-2 file:text-white file:transition file:hover:bg-violet-500"
            />

            {resume && (
              <p className="mt-4 text-sm text-violet-400">
                Selected: {resume.name}
              </p>
            )}
          </div>

          {/* JOB DESCRIPTION */}

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <label
              htmlFor="job-description"
              className="block text-lg font-medium"
            >
              Target job description
            </label>

            <p className="mt-2 text-sm text-zinc-500">
              Paste the job description for the role you want to
              practice for.
            </p>

            <textarea
              id="job-description"
              rows={9}
              value={jobDescription}
              onChange={(event) => {
                setJobDescription(event.target.value);
                setError("");
              }}
              placeholder="Paste the job description here..."
              className="mt-6 w-full resize-none rounded-lg border border-zinc-800 bg-[#08090d] p-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-500"
            />
          </div>

          {/* ERROR */}

          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* BUTTONS */}

          <div className="flex items-center justify-between pt-4">
            <Link
              href="/"
              className="text-sm text-zinc-500 transition hover:text-white"
            >
              ← Back
            </Link>

            <button
              type="submit"
              disabled={isLoading}
              className="rounded-lg bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading
                ? "Analyzing Resume..."
                : "Analyze & Generate Interview →"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}