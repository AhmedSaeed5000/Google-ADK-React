import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { HttpAgent } from "@ag-ui/client";
// CHANGED: guide pages target other agent names; registered from these group files (no doc step does it).
import { harnessAgents as ga } from "../../../../harness/agents-a";
import { harnessAgents as gb } from "../../../../harness/agents-b";
import { harnessAgents as gc } from "../../../../harness/agents-c";

const runtime = new CopilotRuntime({
  agents: {
    my_agent: new HttpAgent({ url: "http://localhost:8191/" }), // CHANGED: doc port 8000 -> 8191 (never 8000)
  },
  // [!code highlight:8]
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Threads are per-user. Without this, every visitor shares one history.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

// CHANGED: the guide pages share this route ("/api/copilotkit" in their own snippets). They get a
// second runtime with the quickstart agent plus their own agent names, without the Intelligence
// options (the quickstart's own "Running without the Intelligence Platform?" fallback): with every
// page agent registered on the Intelligence runtime the browser joins one channel per agent.
// The quickstart page (/) keeps the doc's runtime above as written.
const pagesHandler = createCopilotRuntimeHandler({
  runtime: new CopilotRuntime({
    agents: { my_agent: new HttpAgent({ url: "http://localhost:8191/" }), ...ga, ...gb, ...gc },
  }),
  basePath: "/api/copilotkit",
});
const route = (request: Request) => {
  let page = "/";
  try { page = new URL(request.headers.get("referer") ?? "").pathname; } catch {}
  return (page === "/" ? handler : pagesHandler)(request);
};

export const GET = route; // CHANGED: doc exports `handler`
export const POST = route; // CHANGED: doc exports `handler`
