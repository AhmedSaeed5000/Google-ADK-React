// CHANGED: agent names the generative-UI pages use on the shared /api/copilotkit runtime but no doc step
// registers. Group B (generative UI), backend/group_b.py on 8193: one path per agent name.
import { HttpAgent } from "@ag-ui/client";
export const harnessAgents: Record<string, HttpAgent> = {
  "gen-ui-tool-based": new HttpAgent({ url: "http://localhost:8193/tool-based" }), // generative-ui/tool-based
  "tool-rendering": new HttpAgent({ url: "http://localhost:8193/tool-rendering" }), // generative-ui/tool-rendering (per-tool)
  "tool-rendering-default-catchall": new HttpAgent({ url: "http://localhost:8193/tool-rendering" }), // same page, default catch-all
  "tool-rendering-custom-catchall": new HttpAgent({ url: "http://localhost:8193/tool-rendering" }), // same page, custom catch-all
  "components-adk": new HttpAgent({ url: "http://localhost:8193/components" }), // ADDED: generative-ui/components/* with ?agent=adk (backend/b_components.py)
};
