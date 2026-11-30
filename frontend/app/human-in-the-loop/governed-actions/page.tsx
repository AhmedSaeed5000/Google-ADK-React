"use client"; // ADDED
// ADDED: page: the doc shows no page, provider or ADK agent (its only agent is LangGraph Python). The doc's
// components run in a provider on agent "governed-actions" (CHANGED: id), served by an ADK agent with
// AGUIToolset() so the frontend tool reaches the model (backend/group_c.py).
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { GovernedActionApproval, GovernedActionTool } from "./governed";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="governed-actions">
      <GovernedActionApproval />
      <GovernedActionTool />
      <div style={{ height: "100vh" }}>
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
