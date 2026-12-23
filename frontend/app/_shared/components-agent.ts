"use client";
// ADDED: agent switch for the Components and surfaces pages (generative-ui/components/*).
// Default: `my_agent`, the ADK quickstart agent a reader of these docs has (the verbatim evidence:
// FINDINGS.md #20-#25, #27). With `?agent=adk`: `components-adk` (backend/b_components.py), the
// quickstart agent plus the two steps other ADK doc pages publish (AGUIToolset, context in the
// prompt). That variant is evidence of what is missing, not a fix: the findings stand.
import { useEffect, useState } from "react";

export function useComponentsAgent(): string | null {
  const [agentId, setAgentId] = useState<string | null>(null);
  useEffect(() => {
    const adk = new URL(window.location.href).searchParams.get("agent") === "adk";
    setAgentId(adk ? "components-adk" : "my_agent");
  }, []);
  return agentId;
}
