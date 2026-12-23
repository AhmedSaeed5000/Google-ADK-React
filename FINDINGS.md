# Findings: CopilotKit docs, Google ADK + React

Open doc defects for https://docs.copilotkit.ai/google-adk (React pages), found by following each page verbatim in this harness.

Stack: `@copilotkit/react-core` 1.93.1, `@copilotkit/react-ui` 1.93.1, `@copilotkit/runtime` 1.93.1, `@ag-ui/client` 1.0.5 (the doc pins 1.0.2), Next.js 16.4.5, React 19.3.0 · `google-adk` 2.16.0, `ag-ui-adk` 0.15.1, `google-genai` 3.9.0, `litellm` 1.113.1 (agents on OpenAI `gpt-6-luna` via LiteLlm), FastAPI 0.166.0 · Node 26.7.0, npm 11, Python 3.13 (doc: 3.12+) · Microsoft Windows 11 Pro · docs snapshot 2026-12-10. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

### [Components and surfaces](https://docs.copilotkit.ai/google-adk/generative-ui/components)

**#20** The page says an existing agent needs no change, but an ADK agent needs two steps the page never gives.
- **Doc:** "Your runtime needs no change: when the provider sends a catalog with at least one component, the runtime gives that run a `render_ui` tool and a short guide. Your agent must pass the run's tools and context to its model, as in step 2. For a LangChain Python agent, add `CopilotKitMiddleware`." Step 2 is a TanStack AI built-in agent; nothing is said for ADK.
- **Result:** on the ADK quickstart agent the model writes the UI as HTML/JSX text and no component renders (2/2 probes, every Components page). The backend logs: `Frontend tools ['render_ui'] were sent with this run but the agent tree has no AGUIToolset, so they will not be declared to the model.`
- **Cause (ag-ui-adk 0.15.1):** (1) the run's frontend tools reach the model only through an `AGUIToolset()` in the agent's `tools`; (2) the runtime sends the `render_ui` guide as a context entry, and ag-ui-adk stores context in session state (`_ag_ui_context`) without putting it in the prompt. The ADK Agent App Context page says so itself ("Nothing puts it in the prompt"), contradicting this page.
- **Confirmed by harness:** `backend/b_components.py` (`?agent=adk` on each page) adds only those two steps, both copied from other ADK pages (`AGUIToolset()` from Tool-based, the `InstructionProvider` from Agent App Context). With it, 8 of the 9 Components pages render (2/2 probes each); State and actions still fails (#24).
- **Also:** the runtime answers `render_ui` itself, after the agent's run has ended (its result goes to the browser), so the ADK agent never receives it in that run and the model cannot correct rejected operations in the same turn. ag-ui-adk keeps an execution with a pending tool call open until the 600 s stale timeout; during probing, after about 10 renders the agent refused every run with `RuntimeError: Maximum concurrent executions (10) reached` (default `max_concurrent_executions=10`). That the pending `render_ui` call is what holds the execution open is the likely cause, not confirmed.
- **Also:** with the #20 steps the model can still send invalid A2UI operations (seen once: `createSurface.components must be a non-empty array`, then every later operation `surface "…" does not exist`; not reproduced in 6 probes).

### [Surfaces](https://docs.copilotkit.ai/google-adk/generative-ui/components/surfaces)

**#21** Same cause as #20.
- **Result:** the agent writes an HTML product grid as text; the `featured` surface keeps its fallback. With the #20 steps the ProductGrid renders in the Featured Products area (2/2).

### [Catalogs](https://docs.copilotkit.ai/google-adk/generative-ui/components/catalogs)

**#22** Same cause as #20.
- **Result:** no `ProductCard` renders; the reply is text. With the #20 steps the cards render (2/2).

### [Standard catalog](https://docs.copilotkit.ai/google-adk/generative-ui/components/standard-catalog)

**#23** Same cause as #20.
- **Result:** no table or chart renders; the reply is text. With the #20 steps they render (2/2).

### [State and actions](https://docs.copilotkit.ai/google-adk/generative-ui/components/state-and-actions)

**#24** Same cause as #20, and the page fails even with it fixed.
- **Result:** on the quickstart agent nothing renders. With the #20 steps a tool call is made, but the reply stays empty, no `ProductCard` renders and the cart never fills (3/3 probes). The reference openai-agents-python harness shows the same result on its own agent, so this part is the page's, not ADK's. `shopUI` is split across separate `createGenerativeUI` blocks on the page (merged into one catalog in the harness).

### [Theming](https://docs.copilotkit.ai/google-adk/generative-ui/components/theming)

**#25** Same cause as #20.
- **Result:** no themed component renders; the reply is text. With the #20 steps it renders (2/2).

### [Adopt from A2UI](https://docs.copilotkit.ai/google-adk/generative-ui/components/from-a2ui)

**#27** Same cause as #20.
- **Result:** no `Airport`/`Arrow` surface renders on the quickstart agent. With the #20 steps it renders (2/2). Earlier runs also logged `operation must contain exactly one of createSurface, updateComponents, updateDataModel, deleteSurface, callRendererFunction`; not seen in today's probes.

### [Carousel](https://docs.copilotkit.ai/google-adk/generative-ui/components/standard-catalog/carousel)

**#62** The standard-catalog `Carousel` does not scroll: its arrows stay disabled even when the slides overflow.
- **Doc:** "A horizontally scrolling row that snaps to its CarouselItem or CarouselMediaItem children, with arrows."
- **Result:** on the built-in agent (the page's own setup) the agent renders a `Carousel` (`role="region"`, `aria-roledescription="carousel"`) with all slides and Previous/Next buttons, but both buttons are `disabled` while the last slide is cut off at the right edge; the slides sit in one squeezed row rather than snapping cards (2/2, six slides). With three slides everything fits, so the arrows are disabled as expected.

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
- **#26** Transports (team doc ⚠️ Working; filmed as ✅ by user decision 2026-12-02): the page gives no ADK backend; the markdown transport works (the table renders), the tool transport renders no component. Re-probed 2026-12-14 on the ADK quickstart agent: no component renders (2/2, same cause as #20); works with the #20 steps (2/2). Status left for the owner to decide.
- **#28** Markdown mode: the only agent given is the TanStack AI/OpenAI one. Re-probed 2026-12-14 on the ADK quickstart agent: no component renders (2/2; the model writes HTML), because the markdown guide arrives as run context, which ADK drops (#20). Works with the #20 steps (2/2). ADDED (2026-12-23): the page runs on `components-adk` (`backend/b_components.py`), which has those steps.
- **#29** Tool Call Rendering: the prose shows only `get_weather`; the full tools and agent are in the Code tab; `./suggestions` is never shown.
- **#30** A2UI / Dynamic Schema: `page.tsx` imports `A2UIFormat` from the showcase path `../../../../_shared/ts/a2ui-format` (Code tab only); `./chat`, `_components/badge` and `_components/button` are never shown.
- **#31** Fixed Schema A2UI: `agents.a2ui_format` (`inference_format`, `validate_format`), the Express template files and the `npm run export:a2ui-catalogs` script are never shown (the harness runs the Direct JSON path); `./chat`, `../_components/*` and `agents.shared_chat` are never shown; airports, airline and price may stay empty.
- **#32** JSON Render / Hashbrown: the Code-tab routes call `${AGENT_URL}/byoc_json_render` and `/declarative-hashbrown` on an agent server / `registry.py` that is never shown.
- **#33** MCP Apps: the runtime snippet's default URL `https://mcp.excalidraw.com` answers POST with a 308 redirect to `/mcp`; a later snippet on the page uses `https://mcp.excalidraw.com/mcp`.
- **#50** Shared State (team doc ⚠️ Working; filmed as ✅ by user decision 2026-12-02): the agent file is a fragment (`set_notes`, `_inject_preferences`, `_INSTRUCTION`, `get_model` never defined: NameError as published); with the showcase file's helpers added (`ADDED:`), preferences and notes sync.
- **#51** Render agent state in your app: `Canvas.tsx` uses `useEffect` with no `"use client"`; adding an item needs an agent tool the page never defines (harness: `backend/c_rendering_in_app.py`, `ADDED:`).
- **#52** State Streaming: the agent imports `agents.shared_chat`; the linked showcase `shared_chat.py` imports the unpublished `agents._header_forwarding`.
- **#53** State Rendering: the agent is the same fragment as Shared State (#50), and `DemoLayout` is used but never shown.
- **#54** Agent Read-Only Context (team doc ⚠️ Working; filmed as ✅ by user decision 2026-12-02): `page.tsx` imports `./demo-layout` and `./suggestions`, never shown (`Module not found: Can't resolve './demo-layout'`); works with both files added.
- **#55** HITL Overview: the step agent calls `generate_task_steps` while the UI registers `book_call` (works with the Code tab's `hitl_in_chat_book_call_agent.py`); the `page.tsx` step snippet is cut off.
- **#56** Governed Action Approval UI: no page, provider or ADK agent; the only agent (`send_email` with `interrupt`) is LangGraph Python (harness: the frontend-tools `AGUIToolset()` agent).
- **#57** WebMCP: `searchOrders` is never defined; the chat path needs an ADK agent with `AGUIToolset()`, which the page never mentions.
- **#58** Readables: `agent.py` builds `adk_agent` but never creates the FastAPI app or the endpoint (the quickstart pattern is used).
- **#16** Runs on OpenAI via LiteLlm (no Gemini key); results may differ from Gemini.
- **#59** Sub-agents: imports `agents.shared_chat` (`get_model(model)`, `stop_on_terminal_text`), never shown.
- **#60** Components and surfaces (built-in agent, step 2): on `@tanstack/ai` 1.13.1 every run fails with `chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.`; the factory passes no `threadId` (fix: `threadId: input.threadId`). The same omission is a `tsc` error on the `chat({...})` call.
- **#61** Components and surfaces (install step): `npm install @copilotkit/react-core @copilotkit/runtime @tanstack/ai @tanstack/ai-openai` fails with `notarget No matching version found for @tanstack/ai@^1.14.0`: `@tanstack/ai-openai` 1.3.0 pulls `@tanstack/openai-base` 1.3.0 (published 2026-12-11), which requires an unpublished `@tanstack/ai` 1.14 (latest 1.13.1). Upstream packaging, not the doc text; the harness pins `@tanstack/openai-base` 1.2.1 with an npm `overrides` entry.
- **#63** A2UI / Dynamic Schema / Fixed Schema: the pages import `zod` without a version (Fixed Schema: `npm install @copilotkit/a2ui-renderer zod`), which installs zod 4 today, while `@copilotkit/a2ui-renderer` 1.93.1 validates with zod 3. When a generated component misses a prop, the surface fails with `A2UI render error: Cannot read properties of undefined (reading 'map')`. The harness uses `zod` 3.25 plus the `zod4` alias, as the JSON Render page describes.
