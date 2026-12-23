"use client";
// CHANGED: the page gives only a TanStack AI built-in agent (an OpenAI model), no Google ADK agent; the chat runs on
// the ADK quickstart agent my_agent (backend/main.py), the agent a reader of these docs has.
// Doc: generative-ui/components/theming - the `theme` option (first block) with the "Colors for each
// mode" dark block merged in. CHANGED: chat + agentId my_agent.
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { useComponentsAgent } from "../../../_shared/components-agent"; // ADDED

export default function Page() {
  const agentId = useComponentsAgent(); // ADDED: my_agent, or components-adk with ?agent=adk (_shared/components-agent.ts)
  return (
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit"
      generativeUI={{
        ui: standardUI,
        theme: {
          "--a2ui-color-accent": "#d97706",
          "--a2ui-font-family": "Inter, sans-serif",
          "--a2ui-radius-md": "10px",
        },
      }}
    >
      <div style={{ height: "100vh" }}>{agentId && <CopilotChat agentId={agentId} />}</div>
    </CopilotKitProvider>
  );
}
