"use client";
// CHANGED: the page gives only a TanStack AI built-in agent (an OpenAI model), no Google ADK agent; the chat runs on
// the ADK quickstart agent my_agent (backend/main.py), the agent a reader of these docs has.

import { CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return <CopilotChat agentId="my_agent" />; // CHANGED: doc renders <CopilotChat /> (no agent named)
}
