"use client";
// CHANGED: the page gives no Google ADK agent, only "put the run's context entries into its system prompt". The chat
// runs on components-adk (backend/b_components.py), which does that the way the Agent App Context page shows.
// Doc: transports "Markdown transport" / markdown-mode "Turn it on" provider, verbatim.
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

export default function Page() {
  const agentId = "components-adk"; // ADDED: the quickstart agent my_agent never sees the markdown guide
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: standardUI, transport: "markdown" }}>
      <div style={{ height: "100vh" }}><CopilotChat agentId={agentId} /></div>
    </CopilotKitProvider>
  );
}
