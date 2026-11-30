"use client";
// ADDED: mounts the doc's OrderSearch inside a CopilotKit provider ("inside your existing
// CopilotKitProvider"), with a toggle to check that unmounting unregisters the WebMCP tool.
// CHANGED: agent "webmcp", an ADK agent with AGUIToolset() so the frontend tool reaches the model.
import { useState } from "react";
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import { OrderSearch } from "./OrderSearch";

export default function WebMcpPage() {
  const [mounted, setMounted] = useState(true);
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="webmcp">
      <main style={{ padding: 24 }}>
        <button data-testid="toggle" onClick={() => setMounted((m) => !m)}>
          {mounted ? "Unmount OrderSearch" : "Mount OrderSearch"}
        </button>
        {mounted && <OrderSearch />}
        <CopilotSidebar />
      </main>
    </CopilotKit>
  );
}
