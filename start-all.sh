#!/usr/bin/env bash
# CHANGED: starts the Google ADK + React harness on its harness ports (QA-RULES §4: never 3000/8000).
#   8191 quickstart agent (backend/main.py). The doc runs `uv run main.py`, whose __main__ binds port 8000;
#        the same app is served with uvicorn on 8191 instead. OPENAI_API_KEY comes from backend/.env (the agents run on OpenAI
#        via LiteLlm; the doc's `export GOOGLE_API_KEY=...` is not used).
#   8192-8194 page agents (see the PAGE AGENTS block below)
#   3190 Next.js frontend; Copilot Runtime at /api/copilotkit (doc's app/api/copilotkit/[[...slug]]/route.ts)
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run --env-file .env uvicorn main:app --host 0.0.0.0 --port 8191 > ../logs/backend-8191.log 2>&1) &
# ── PAGE AGENTS: one line per page backend (ports 8192-8194)
(cd backend && uv run --env-file .env uvicorn group_a:app --host 0.0.0.0 --port 8192 > ../logs/backend-8192.log 2>&1) &  # chat, look and feel, threads, frontend tools
(cd backend && uv run --env-file .env uvicorn group_b:app --host 0.0.0.0 --port 8193 > ../logs/backend-8193.log 2>&1) &  # generative UI
(cd backend && uv run --env-file .env uvicorn group_c:app --host 0.0.0.0 --port 8194 > ../logs/backend-8194.log 2>&1) &  # shared state, HITL, webmcp, sub-agents
# ── END PAGE AGENTS
(cd frontend && npm run dev > ../logs/frontend-3190.log 2>&1) &
wait
