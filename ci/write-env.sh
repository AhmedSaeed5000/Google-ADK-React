#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
# CHANGED: no Google key in CI, so every ADK agent runs on OpenAI gpt-6-luna via LiteLlm (doc: `export GOOGLE_API_KEY=...`).
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the ADK agents will fail"
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > backend/.env
# The Reasoning agent (a_reasoning.py) runs on the doc's Gemini model: it needs GOOGLE_API_KEY.
[ -n "${GOOGLE_API_KEY:-}" ] || echo "::warning::secret GOOGLE_API_KEY is not set; the Reasoning pages will fail"
printf 'GOOGLE_API_KEY=%s\n' "${GOOGLE_API_KEY:-}" >> backend/.env
# Quickstart runtime (Intelligence): the doc's `npx copilotkit@latest project select` writes it to .env.
printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "${CPK_INTELLIGENCE_API_KEY:-}" > frontend/.env
: > frontend/.env.local
# MCP Apps: the doc's own override. Its default URL (https://mcp.excalidraw.com) 308-redirects; the page's
# later snippet uses https://mcp.excalidraw.com/mcp (FINDINGS #33, minor).
printf 'MCP_SERVER_URL=https://mcp.excalidraw.com/mcp\n' >> frontend/.env.local
# Voice page transcription key (doc: OPENAI_TRANSCRIPTION_API_KEY, the OpenAI Whisper service).
if [ -n "${OPENAI_API_KEY:-}" ]; then
  printf 'OPENAI_TRANSCRIPTION_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env.local
fi
