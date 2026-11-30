"use client";
// Doc: generative-ui/a2ui/advanced, "Pass it to the provider" src/app/page.tsx, verbatim except the
// CHANGED lines: the section builds on Dynamic Schema A2UI ("When using Dynamic Schema A2UI"), so the
// provider points at that page's runtime and agent, and uses the page's own combined form
// `a2ui={{ catalog: myCatalog, loadingComponent: A2UIProgress }}` with that page's catalog.

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { A2UIProgress } from "@/components/a2ui-progress";
import { myCatalog } from "../declarative-gen-ui/a2ui/catalog"; // CHANGED: the Dynamic Schema page's catalog

export default function Page() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-declarative-gen-ui" // CHANGED: doc "/api/copilotkit"
      agent="declarative-gen-ui" // CHANGED: the Dynamic Schema agent
      a2ui={{ catalog: myCatalog, loadingComponent: A2UIProgress }} // CHANGED: doc's combined form
    >
      <CopilotChat className="flex-1" />
    </CopilotKit>
  );
}
