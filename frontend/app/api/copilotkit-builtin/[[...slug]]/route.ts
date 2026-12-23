// Doc: google-adk/generative-ui/components, step "Add the runtime and an agent" (React tab), verbatim:
// a built-in agent in factory mode, the model called with TanStack AI. Serves the Standard catalog
// component pages (generative-ui/components-sub/standard-catalog/<component>), which use the built-in
// agent rather than an ADK agent (an ADK agent needs two steps the Components pages never give: FINDINGS.md #20).
// CHANGED: served at /api/copilotkit-builtin (doc: app/api/copilotkit/[[...slug]]/route.ts, basePath
// "/api/copilotkit"), because /api/copilotkit is the ADK quickstart runtime in this harness.
// OPENAI_API_KEY comes from frontend/.env.local, as the doc says.
import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";
import {
  BuiltInAgent,
  convertInputToTanStackAI,
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts, tools } = convertInputToTanStackAI(input);
    return chat({
      adapter: openaiText("gpt-6-luna"),
      messages,
      systemPrompts: [
        "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
        ...systemPrompts,
      ],
      tools,
      abortController,
      threadId: input.threadId, // ADDED: @tanstack/ai 1.13 throws "chat() needs a threadId" without it (FINDINGS.md #60)
    });
  },
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-builtin" }); // CHANGED: basePath

export const GET = handler;
export const POST = handler;
