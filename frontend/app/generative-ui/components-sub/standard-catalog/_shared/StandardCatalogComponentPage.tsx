"use client";
// ADDED: the shell of one Standard catalog component page
// (google-adk/generative-ui/components/standard-catalog/<component>). Those doc pages publish no code of
// their own: a description, a live preview and a props table. Each harness page renders the doc's
// "Turn on generative UI" provider (`generativeUI={{ ui: standardUI }}`) with a chat on the built-in agent
// (/api/copilotkit-builtin, the doc's own step-2 runtime) and one prompt that asks for that component.
// Only the header and the suggestion chip are the harness's.
import { useMemo } from "react";
import { CopilotKitProvider, CopilotChat, useConfigureSuggestions } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

export type StandardCatalogComponent = {
  /** The component's name in the catalog, e.g. "Box". */
  name: string;
  /** The URL segment of its doc page, e.g. "box". */
  slug: string;
  /** The doc page's own one-line description, verbatim. */
  description: string;
  /** A prompt that makes the agent render this component. */
  prompt: string;
};

function Suggestions({ component }: { component: StandardCatalogComponent }) {
  // A stable config object: a new object on every render made the page reload in a loop.
  const config = useMemo(
    () => ({
      suggestions: [{ title: `Show a ${component.name}`, message: component.prompt }],
      available: "always" as const,
      consumerAgentId: "default", // the built-in agent's chat, not the root provider's my_agent
    }),
    [component.name, component.prompt],
  );
  useConfigureSuggestions(config);
  return null;
}

export function StandardCatalogComponentPage({ component }: { component: StandardCatalogComponent }) {
  const docUrl = `https://docs.copilotkit.ai/google-adk/generative-ui/components/standard-catalog/${component.slug}`;
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-builtin" generativeUI={{ ui: standardUI }}>
      <Suggestions component={component} />
      <div className="flex h-screen flex-col">
        <header className="border-b border-neutral-200 px-6 py-4">
          <p className="text-xs uppercase tracking-wide text-neutral-500">Standard catalog · Layout</p>
          <h1 className="text-xl font-semibold">{component.name}</h1>
          <p className="mt-1 max-w-3xl text-sm text-neutral-600">{component.description}</p>
          <a className="mt-1 inline-block text-sm text-blue-600 underline" href={docUrl} target="_blank" rel="noreferrer">
            {docUrl}
          </a>
        </header>
        <div className="min-h-0 flex-1">
          {/* CHANGED: agentId "default" (the doc's chat names none): the harness root layout's quickstart
              provider sets agent="my_agent", which the chat would otherwise inherit. */}
          <CopilotChat agentId="default" />
        </div>
      </div>
    </CopilotKitProvider>
  );
}
