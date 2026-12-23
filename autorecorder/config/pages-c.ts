/**
 * Group C pages (shared state, HITL, WebMCP, agent capabilities) of docs.copilotkit.ai/google-adk.
 * Page agents: backend/group_c.py on 8194, registered in frontend/harness/agents-c.ts.
 */
export const PAGES_C = [
  {
    id: 'shared-state', name: 'Shared State - read and write', videoName: 'SharedState',
    docPath: 'shared-state', route: 'shared-state-read-write',
    ideFile: 'backend/c_shared_state.py', startLine: 1, endLine: 147,
    extraTabs: [{ filePath: 'frontend/app/shared-state-read-write/page.tsx', startLine: 40, endLine: 70 }],
    prompt: 'Remember that I love hiking. Also, what is my name?',
    waitAfterPromptMs: 20000, // recorder: the text reply lands before set_notes fills the scratch pad, so a shorter wait ends the take mid-run
  },
  {
    id: 'rendering-in-app', name: 'Shared State - Render agent state in your app', videoName: 'RenderAgentState',
    docPath: 'shared-state/rendering-in-app', route: 'shared-state/rendering-in-app/harness', // ✅: harness copy with agent="canvas_agent" (minor note)
    ideFile: 'frontend/components/Canvas.tsx', startLine: 20, endLine: 54,
    extraTabs: [
      { filePath: 'frontend/app/shared-state/rendering-in-app/page.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/app/shared-state/rendering-in-app/harness/page.tsx', startLine: 1, endLine: 16 },
      { filePath: 'backend/c_rendering_in_app.py', startLine: 1, endLine: 39 }, // ADDED agent: the page gives none
    ],
    prompt: 'Add a task called "Write the launch post".', // the doc's "Try it" (take: runRenderingInAppAction)
  },
  {
    id: 'state-streaming', name: 'Shared State - State Streaming', videoName: 'StateStreaming',
    docPath: 'shared-state/streaming', route: 'shared-state-streaming',
    ideFile: 'backend/c_shared_state_streaming.py', startLine: 30, endLine: 82,
    extraTabs: [
      { filePath: 'backend/group_c.py', startLine: 37, endLine: 50 },
      { filePath: 'frontend/app/shared-state-streaming/page.tsx', startLine: 25, endLine: 43 },
    ],
    prompt: 'Write a short poem about autumn leaves.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'agent-readonly', name: 'Shared State - Agent Read-Only Context', videoName: 'AgentReadOnly',
    docPath: 'shared-state/agent-readonly', route: 'readonly-state-agent-context',
    ideFile: 'backend/c_readonly.py', startLine: 1, endLine: 47,
    extraTabs: [{ filePath: 'frontend/app/readonly-state-agent-context/page.tsx', startLine: 1, endLine: 74 }],
    prompt: 'What do you know about me from my context?',
  },
  {
    id: 'human-in-the-loop', name: 'Human in the Loop - useHumanInTheLoop', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: 'hitl-in-chat',
    ideFile: 'frontend/app/hitl-in-chat/page.tsx', startLine: 51, endLine: 77,
    extraTabs: [{ filePath: 'backend/c_hitl.py', startLine: 1, endLine: 35 }],
    prompt: 'Please book an intro call with the sales team to discuss pricing. My name is Alex.',
    demo: {
      render: { selector: '[data-testid="time-picker-card"]', timeoutMs: 90000, required: 'The time picker never showed.' },
      click: { selector: '[data-testid="time-picker-slot"]', missing: 'No time slot to pick.', beatMs: 2500 },
    },
    waitAfterPromptMs: 8000,
  },
  {
    id: 'governed-actions', name: 'Human in the Loop - Governed Actions', videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: 'human-in-the-loop/governed-actions',
    ideFile: 'frontend/app/human-in-the-loop/governed-actions/governed.tsx', startLine: 20, endLine: 60,
    extraTabs: [{ filePath: 'frontend/app/human-in-the-loop/governed-actions/page.tsx', startLine: 1, endLine: 19 }],
    prompt: 'Send an email to bob@example.com saying the invoice is paid. Ask for approval first with approve_governed_action (verdict require_approval).',
    // The page's feature is the approval card: wait for it, click "Reject" (the doc's own check: the agent replies that it did not send).
    demo: {
      render: { selector: 'button:has-text("Approve and run")', timeoutMs: 90000, required: 'The approval card never showed.' },
      click: { selector: 'button:has-text("Reject")', missing: 'No "Reject" button.', beatMs: 2500 },
    },
    waitAfterPromptMs: 8000,
  },
  {
    id: 'webmcp', name: 'Browser Agents - WebMCP', videoName: 'WebMCP',
    docPath: 'webmcp', route: 'webmcp',
    ideFile: 'frontend/app/webmcp/OrderSearch.tsx', startLine: 1, endLine: 31,
    prompt: 'Which of my orders are shipped?',
  },
  {
    id: 'agent-app-context', name: 'Agent Capabilities - Readables', videoName: 'Readables',
    docPath: 'agent-app-context', route: 'agent-app-context',
    ideFile: 'frontend/app/agent-app-context/YourComponent.tsx', startLine: 1, endLine: 23,
    extraTabs: [{ filePath: 'backend/c_agent_app_context.py', startLine: 1, endLine: 50 }],
    prompt: 'Who are my colleagues and what are their roles?',
  },
  {
    id: 'subagents', name: 'Multi-Agent - Sub-Agents', videoName: 'SubAgents',
    docPath: 'multi-agent/subagents', route: 'subagents',
    ideFile: 'backend/c_subagents.py', startLine: 180, endLine: 262,
    extraTabs: [{ filePath: 'frontend/app/subagents/delegation-log.tsx', startLine: 1, endLine: 60 }],
    prompt: 'Write a short blog post about why cats are great.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
];
