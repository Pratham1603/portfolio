---
title: "AI Market Intelligence Agent"
date: "2026-12-01"
description: "Autonomous multi-agent market intelligence platform that plans research tasks, crawls live web docs via Context.dev, evaluates impact with Laya AI, and streams cited executive dossiers in real time."
summary: "Autonomous multi-agent market intelligence platform that plans research tasks, crawls live web docs via Context.dev, evaluates impact with Laya AI, and streams cited executive dossiers in real time."
highlight: "Multi-Agent Research | LangGraph, Gemini, Context.dev & Laya AI"
image: "/images/projects/market-intelligence-agent.png"
status: "active"
label: "Website"
link: "https://market-intelligence-agent-vert.vercel.app"
secondaryLabel: "Github"
secondaryLink: "https://github.com/Pratham1603/market-intelligence-agent/"
tags: ["AI Agents", "Context & RAG", "Security and Evaluation", "Automation and Workflow"]
techStack: ["Next.js 15", "React 19", "FastAPI", "LangGraph", "Google Gemini", "Context.dev", "Laya AI", "Firebase", "Langfuse"]
category: "AI Agents"
featured: true
published: true
github: "https://github.com/Pratham1603/market-intelligence-agent/"
---

# AI Market Intelligence Agent

An autonomous multi-agent market intelligence platform designed for founders, strategy executives, product managers, and analysts. Users input high-level market or competitive questions, and the agent decomposes the query, plans parallel research tasks, crawls live web and official documentation via **Context.dev**, evaluates impact through **Laya AI**, and synthesizes structured, cited executive dossiers in real time.

## Key Features

- **Autonomous Multi-Task Planner**: Decomposes strategic inquiries into parallelized research tasks orchestrated via a LangGraph cyclical state machine.
- **4 Adaptive Strategic Modes**: Supports Deep Research, Fast Web Search (sub-3s factual lookup), Company Focus (changelog & pricing diffs), and Market Analysis (competitive benchmarking).
- **Laya AI Decision Engine & Contradiction Detection**: Computes quantitative impact scores (0–100), change certainty, and flags discrepancies between official vendor docs and third-party news.
- **3-Column Collapsible Research Workbench**: Streams step-by-step agent progress, live executive synthesis via SSE, and verified ground-truth sources side by side.
- **Executive Export & Cloud Archive**: 1-click Markdown copy/download, publication-ready PDF export, and persistent Cloud Firestore history archive.

## Tech Stack

- **Frontend**: Next.js 15 (Turbopack), React 19, TypeScript, Tailwind CSS v4, GSAP
- **Backend & Orchestration**: Python 3.12+, FastAPI (SSE streaming), LangGraph, LangChain
- **Models, Retrieval & Scoring**: Google Gemini 1.5 Flash / Pro, Context.dev REST API, Laya AI
- **Auth, Storage & Observability**: Firebase Auth, Cloud Firestore, Langfuse
