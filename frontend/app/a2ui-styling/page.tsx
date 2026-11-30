"use client";
// ADDED: the Styling page themes A2UI surfaces but has no agent or page of its own; the surfaces come
// from the Dynamic Schema A2UI page's runtime and agent (the same chat as /declarative-gen-ui).
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { myCatalog } from "../declarative-gen-ui/a2ui/catalog";

export default function Page() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-declarative-gen-ui"
      agent="declarative-gen-ui"
      a2ui={{ catalog: myCatalog }}
    >
      <div style={{ height: "100vh" }}>
        <CopilotChat agentId="declarative-gen-ui" />
      </div>
    </CopilotKit>
  );
}
