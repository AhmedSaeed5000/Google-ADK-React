"use client";
// CHANGED: the page gives only a TanStack AI built-in agent (an OpenAI model), no Google ADK agent; the chat runs on
// the ADK quickstart agent my_agent (backend/main.py), the agent a reader of these docs has.
// Doc: generative-ui/components/standard-catalog "Drop components" (appUI with standardUI.omit), verbatim.
// CHANGED: provider + chat on my_agent.
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { useComponentsAgent } from "../../../_shared/components-agent"; // ADDED

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});

export default function Page() {
  const agentId = useComponentsAgent(); // ADDED: my_agent, or components-adk with ?agent=adk (_shared/components-agent.ts)
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: appUI }}>
      <div style={{ height: "100vh" }}>{agentId && <CopilotChat agentId={agentId} />}</div>
    </CopilotKitProvider>
  );
}
