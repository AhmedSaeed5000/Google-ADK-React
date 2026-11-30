#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
# The doc's key: `export GOOGLE_API_KEY=...` (quickstart); every ADK agent reads it through google-genai.
[ -n "${GOOGLE_API_KEY:-}" ] || echo "::warning::secret GOOGLE_API_KEY is not set; the ADK agents will fail"
printf 'GOOGLE_API_KEY=%s\n' "${GOOGLE_API_KEY:-}" > backend/.env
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
