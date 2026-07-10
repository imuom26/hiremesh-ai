# HireMesh AI Architecture

## Project Overview

HireMesh AI is a multi-model AI interview intelligence platform powered by Mesh API.

Instead of relying on a single AI model to evaluate interview performance, HireMesh sends candidate responses to multiple AI models acting as specialized judges. Their evaluations are compared and synthesized into a consensus-based interview readiness report.

## Core User Flow

1. Candidate uploads a resume.
2. Candidate provides a target job description.
3. AI analyzes the resume and job requirements.
4. Personalized interview questions are generated.
5. Candidate submits answers to interview questions.
6. Multiple AI models independently evaluate the answers.
7. HireMesh compares model scores, agreements, and disagreements.
8. A consensus engine generates the final interview readiness report.

## Multi-Model Evaluation System

The AI evaluation panel consists of specialized judges:

- Technical Judge
- Communication Judge
- Job-Fit Judge

Each judge evaluates the candidate from a different perspective through Mesh API.

A Consensus Engine analyzes the evaluations and produces:

- Overall readiness score
- Technical score
- Communication score
- Job-fit score
- Model agreement insights
- Model disagreement insights
- Candidate strengths
- Candidate weaknesses
- Personalized improvement recommendations

## Technology Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS

### Backend

- FastAPI
- Python

### AI Integration

- Mesh API
- Multiple Large Language Models
- Structured AI responses

### Database

- Supabase
- PostgreSQL

## High-Level Architecture

Candidate

↓

Next.js Frontend

↓

FastAPI Backend

↓

HireMesh AI Orchestration Layer

↓

Mesh API

↓

Multiple AI Models

↓

Consensus Engine

↓

Supabase Database

↓

Interview Intelligence Dashboard

## Hackathon Goal

HireMesh demonstrates the value of Mesh API by routing AI-powered interview analysis and evaluation through a multi-model architecture.

The platform focuses on four judging criteria:

- Uniqueness
- Polish
- Completeness
- Real-world utility