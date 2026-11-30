"use client";
// ADDED: page: the doc shows only YourComponent. Mounted with a chat in a provider on agent
// "agent-app-context" (CHANGED: id), the doc's agent.py on 8194 (backend/c_agent_app_context.py).
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { YourComponent } from "./YourComponent";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="agent-app-context">
      <div style={{ height: "100vh" }}>
        <YourComponent />
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
