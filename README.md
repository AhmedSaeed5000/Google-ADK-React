# Google ADK + React: CopilotKit docs QA

QA harness for https://docs.copilotkit.ai/google-adk. Every reachable doc page has a route in a real Next.js app with the doc's snippets pasted **verbatim**, backed by the doc's Python ADK agents; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
backend/        Google ADK agents over AG-UI (FastAPI + ag-ui-adk): main.py 8191 (quickstart), group_a 8192, group_b 8193, group_c 8194
frontend/       Next.js app (3190), one route per doc page; Copilot Runtime at /api/copilotkit/[[...slug]]
autorecorder/   clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/   docs snapshot used by the drift check
assignment.json per-page status, findings and clip links
start-all.sh    starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. `backend/.env`: `OPENAI_API_KEY=...` (the ADK agents run on OpenAI via LiteLlm; the doc uses Gemini with `GOOGLE_API_KEY`); `frontend/.env`: `CPK_INTELLIGENCE_API_KEY=...`; `frontend/.env.local`: `OPENAI_TRANSCRIPTION_API_KEY=...` (Voice page only). See `.env.example`.
2. `cd backend && uv sync`, `cd frontend && npm install`, then `bash start-all.sh`.
3. Open http://localhost:3190 (quickstart) or http://localhost:3190/<route>.
