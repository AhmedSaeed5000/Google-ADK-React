// CHANGED: agent names the guide pages use but no doc step registers. Group file, owned by one builder.
// Group C (8194, backend/group_c.py): each name is the agentId the page's own snippet uses.
import { HttpAgent } from "@ag-ui/client";
export const harnessAgents: Record<string, HttpAgent> = {
  "shared-state-read-write": new HttpAgent({ url: "http://localhost:8194/shared-state" }),
  "shared-state-streaming": new HttpAgent({ url: "http://localhost:8194/shared-state-streaming" }),
  "readonly-state-agent-context": new HttpAgent({ url: "http://localhost:8194/agent-readonly" }),
  "hitl-in-chat": new HttpAgent({ url: "http://localhost:8194/human-in-the-loop" }),
  subagents: new HttpAgent({ url: "http://localhost:8194/subagents" }),
  canvas_agent: new HttpAgent({ url: "http://localhost:8194/rendering-in-app" }), // rendering-in-app (the page shows no agent)
  // The next three pages name no agent; the harness pages below give them these ids.
  "agent-app-context": new HttpAgent({ url: "http://localhost:8194/agent-app-context" }),
  "governed-actions": new HttpAgent({ url: "http://localhost:8194/governed-actions" }),
  webmcp: new HttpAgent({ url: "http://localhost:8194/webmcp" }),
};
