# Findings: CopilotKit docs, Google ADK + React

Open doc defects for https://docs.copilotkit.ai/google-adk (React pages), found by following each page verbatim in this harness.

Stack: `@copilotkit/react-core` 1.90.0, `@copilotkit/react-ui` 1.90.0, `@copilotkit/runtime` 1.90.0, `@ag-ui/client` 1.0.5 (the doc pins 1.0.2), Next.js 16.4.5, React 19.3.0 · `google-adk` 2.15.1, `ag-ui-adk` 0.14.0, `google-genai` 2.34.0, `litellm` 1.111.1 (agents on OpenAI `gpt-6-luna` via LiteLlm), FastAPI 0.165.0 · Node 26.7.0, npm 11, Python 3.13 (doc: 3.12+) · Microsoft Windows 11 Pro · docs snapshot 2026-11-30. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

### [Components and surfaces](https://docs.copilotkit.ai/google-adk/generative-ui/components)

**#20** The page gives no Google ADK agent.
- **Doc:** "These steps add generative UI to a Next.js, Angular, React Native or Vue app, with an OpenAI model through TanStack AI." The only agent is `type: "tanstack"` with `openaiText("gpt-6-luna")`.
- **Result:** on the ADK quickstart agent the reply is plain text and no component renders.

### [Surfaces](https://docs.copilotkit.ai/google-adk/generative-ui/components/surfaces)

**#21** Same TanStack AI-only setup, no ADK backend.
- **Result:** the agent can't see the products and no surface renders in the featured area.

### [Catalogs](https://docs.copilotkit.ai/google-adk/generative-ui/components/catalogs)

**#22** No ADK backend.
- **Result:** the tool call is made but no catalog component (`ProductCard`) renders.

### [Standard catalog](https://docs.copilotkit.ai/google-adk/generative-ui/components/standard-catalog)

**#23** No ADK backend.
- **Result:** `render_ui` is called but no component renders.

### [State and actions](https://docs.copilotkit.ai/google-adk/generative-ui/components/state-and-actions)

**#24** No ADK backend.
- **Result:** component rendering is inconsistent and the cart never fills.

### [Theming](https://docs.copilotkit.ai/google-adk/generative-ui/components/theming)

**#25** No ADK backend.
- **Result:** no themed component renders.

### [Transports](https://docs.copilotkit.ai/google-adk/generative-ui/components/transports)

**#26** (⚠️) The page gives no ADK backend.
- **Result:** the markdown transport works (the table renders), but the tool transport renders no component.

### [Adopt from A2UI](https://docs.copilotkit.ai/google-adk/generative-ui/components/from-a2ui)

**#27** No ADK backend, and the migrated surface fails to render.
- **Error:** `operation must contain exactly one of createSurface, updateComponents, updateDataModel, deleteSurface, callRendererFunction`

### [Shared State](https://docs.copilotkit.ai/google-adk/shared-state)

**#50** (⚠️) The agent file is incomplete.
- **Doc:** only `shared_state_read_write_agent = LlmAgent(name="SharedStateReadWriteAgent", model=get_model(), instruction=_INSTRUCTION, tools=[set_notes, AGUIToolset()], before_model_callback=_inject_preferences, after_model_callback=stop_on_terminal_text)`, then "See `src/agents/shared_state_read_write_agent.py` for the bidirectional pattern" (not a link).
- **Result:** as published, a NameError on `set_notes` / `_inject_preferences` / `_INSTRUCTION` / `get_model`.
- **Confirmed by harness:** with the showcase file's helpers added (`ADDED:`), preferences and notes sync.

### [Agent Read-Only Context](https://docs.copilotkit.ai/google-adk/shared-state/agent-readonly)

**#54** (⚠️) Two imported files are never shown.
- **Doc:** `import { ACTIVITIES, DemoLayout } from "./demo-layout"; import { useReadonlyStateAgentContextSuggestions } from "./suggestions";` Neither file is on the page or in its Code tab (agent, `page.tsx`, `route.ts` only).
- **Error:** `Module not found: Can't resolve './demo-layout'`
- **Confirmed by harness:** both files added; the agent is the page's own instruction-provider agent, verbatim.

## Minor notes

- **#1** Quickstart: the runtime hardcodes `http://localhost:8000/` and `uv run main.py` binds `localhost:8000`; neither has an override (harness: port 8191).
- **#2** CopilotChat: `useAgenticChatSuggestions()` comes from `./suggestions`, a file the page never shows.
- **#3** CopilotSidebar: `MainContent` and `Suggestions` are used but never shown.
- **#4** Open, close, and feedback: the feedback snippet calls `analytics`, which is never defined.
- **#5** Headless UI: the snippets are fragments (`visible`, composer, imports never shown).
- **#6** Next.js logs `require('node:crypto').randomUUID()` "unstable value in a Client Component" from `CopilotKitProvider` on every route.
- **#7** Reasoning Messages: React warns that it does not recognize the `elapsedSeconds` prop on a DOM element.
- **#8** Reasoning: no agent is given; Gemini emits reasoning only with `include_thoughts`, which the page never mentions (the Code tab's `shared_chat.py` has an uncalled `build_thinking_chat_agent`).
- **#9** Voice: transcription needs `OPENAI_TRANSCRIPTION_API_KEY` (OpenAI Whisper) on a Gemini app; the backend `agent_server.py` that mounts `/voice` is never shown.
- **#10** Headless Threads: `server.ts` registers the agent as `default` while the quickstart provider targets `my_agent`; `agent` / `verifyAppSession` are never defined.
- **#12** Programmatic Control: the agent (`hitl_in_chat_agent.py`) imports `agents.shared_chat` and asks for `generate_task_steps`, a tool the page never registers; no agent server is shown.
- **#14** Frontend Tools: `./background` and `./suggestions` are never shown, and the snippet stops after the tool (no chat rendered).
- **#15** The Code-tab `shared_chat.py` (imported by most agents) imports the unpublished `agents._header_forwarding`.
- **#28** Markdown mode: the only agent given is the TanStack AI/OpenAI one; it works on the ADK quickstart agent.
- **#29** Tool Call Rendering: the prose shows only `get_weather`; the full tools and agent are in the Code tab; `./suggestions` is never shown.
- **#30** A2UI / Dynamic Schema: `page.tsx` imports `A2UIFormat` from the showcase path `../../../../_shared/ts/a2ui-format` (Code tab only); `./chat`, `_components/badge` and `_components/button` are never shown.
- **#31** Fixed Schema A2UI: `agents.a2ui_format` (`inference_format`, `validate_format`), the Express template files and the `npm run export:a2ui-catalogs` script are never shown (the harness runs the Direct JSON path); `./chat`, `../_components/*` and `agents.shared_chat` are never shown; airports, airline and price may stay empty.
- **#32** JSON Render / Hashbrown: the Code-tab routes call `${AGENT_URL}/byoc_json_render` and `/declarative-hashbrown` on an agent server / `registry.py` that is never shown.
- **#33** MCP Apps: the runtime snippet's default URL `https://mcp.excalidraw.com` answers POST with a 308 redirect to `/mcp`; a later snippet on the page uses `https://mcp.excalidraw.com/mcp`.
- **#51** Render agent state in your app: `Canvas.tsx` uses `useEffect` with no `"use client"`; adding an item needs an agent tool the page never defines.
- **#52** State Streaming: the agent imports `agents.shared_chat`; the linked showcase `shared_chat.py` imports the unpublished `agents._header_forwarding`.
- **#53** State Rendering: the agent is the same fragment as Shared State (#50), and `DemoLayout` is used but never shown.
- **#55** HITL Overview: the step agent calls `generate_task_steps` while the UI registers `book_call` (works with the Code tab's `hitl_in_chat_book_call_agent.py`); the `page.tsx` step snippet is cut off.
- **#56** Governed Action Approval UI: no page, provider or ADK agent; the only agent (`send_email` with `interrupt`) is LangGraph Python (harness: the frontend-tools `AGUIToolset()` agent).
- **#57** WebMCP: `searchOrders` is never defined; the chat path needs an ADK agent with `AGUIToolset()`, which the page never mentions.
- **#58** Readables: `agent.py` builds `adk_agent` but never creates the FastAPI app or the endpoint (the quickstart pattern is used).
- **#16** Runs on OpenAI via LiteLlm (no Gemini key); results may differ from Gemini.
- **#59** Sub-agents: imports `agents.shared_chat` (`get_model(model)`, `stop_on_terminal_text`), never shown.
