"use client";
// CHANGED: the page gives only a TanStack AI built-in agent (an OpenAI model), no Google ADK agent; the chat runs on
// the ADK quickstart agent my_agent (backend/main.py), the agent a reader of these docs has.

import { CopilotChat } from "@copilotkit/react-core/v2";
import { useComponentsAgent } from "../../_shared/components-agent"; // ADDED

export default function Page() {
  const agentId = useComponentsAgent(); // ADDED: my_agent, or components-adk with ?agent=adk (_shared/components-agent.ts)
  return agentId && <CopilotChat agentId={agentId} />; // CHANGED: doc renders <CopilotChat /> (no agent named)
}
