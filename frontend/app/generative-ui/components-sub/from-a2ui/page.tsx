"use client";
// CHANGED: the page gives only a TanStack AI built-in agent (an OpenAI model), no Google ADK agent; the chat runs on
// the ADK quickstart agent my_agent (backend/main.py), the agent a reader of these docs has.
// Doc: generative-ui/components/from-a2ui "After" catalog (appUI acme/flights@1) and "After" provider, verbatim.
// ADDED: the Airport and Arrow React components (the page keeps "your renderers" but never shows them),
// the zod import, and a chat on my_agent (the quickstart agent).
import { z } from "zod";
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { useComponentsAgent } from "../../../_shared/components-agent"; // ADDED

function Airport({ code, city }: { code: string; city: string }) { // ADDED
  return <div className="inline-block border rounded p-2 text-center"><b>{code}</b><div className="text-xs">{city}</div></div>;
}
function Arrow() { // ADDED
  return <span className="mx-2 text-xl">→</span>;
}

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});

export default function Page() {
  const agentId = useComponentsAgent(); // ADDED: my_agent, or components-adk with ?agent=adk (_shared/components-agent.ts)
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: appUI }}>
      <div style={{ height: "100vh" }}>{agentId && <CopilotChat agentId={agentId} />}</div>
    </CopilotKitProvider>
  );
}
