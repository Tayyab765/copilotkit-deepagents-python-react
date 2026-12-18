/**
 * Group C pages (shared state, human-in-the-loop, WebMCP) of https://docs.copilotkit.ai/deepagents.
 * Spread into PAGES in pages.config.ts. Graphs: backend/c/langgraph.json (LangGraph API server on port 8244);
 * agent names: frontend/harness/agents-c.ts.
 * Not registered (the page gives no code to build a demo from): agent-readonly, subagents.
 */
export const PAGES_C = [
  {
    id: 'shared-state', name: 'Shared State', videoName: 'SharedState',
    docPath: 'shared-state', route: 'shared-state-read-write',
    ideFile: 'backend/c/shared_state.py', startLine: 1, endLine: 25,
    extraTabs: [{ filePath: 'frontend/app/shared-state-read-write/page.tsx', startLine: 1, endLine: 43 }],
    // The take clicks "Toggle Language" (spanish) first, then asks.
    prompt: "Hi, I'm Sara. What is my name, and which language should you answer in?",
  },
  {
    id: 'rendering-in-app', name: 'Shared State - Render agent state in your app', videoName: 'RenderAgentState',
    docPath: 'shared-state/rendering-in-app', route: 'shared-state/rendering-in-app/harness',
    ideFile: 'frontend/components/Canvas.tsx', startLine: 1, endLine: 54,
    extraTabs: [
      { filePath: 'frontend/app/shared-state/rendering-in-app/page.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/app/shared-state/rendering-in-app/harness/page.tsx', startLine: 1, endLine: 16 },
    ],
    prompt: 'What is in my Project launch?',
    prompts: ['What is in my Project launch?', 'Mark "Build a prototype" as done.'], // both asked, in order (runRenderingInAppAction)
  },
  {
    id: 'state-streaming', name: 'Shared State - State Streaming', videoName: 'StateStreaming',
    docPath: 'shared-state/streaming', route: 'shared-state-streaming',
    ideFile: 'backend/c/state_streaming.py', startLine: 1, endLine: 63,
    extraTabs: [{ filePath: 'frontend/app/shared-state-streaming/page.tsx', startLine: 1, endLine: 43 }],
    prompt: 'Research the history of the bicycle: plan three searches and mark each done as you go.',
  },
  {
    id: 'human-in-the-loop', name: 'Human in the Loop - Overview', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: 'gen-ui-interrupt',
    ideFile: 'backend/c/interrupt_agent.py', startLine: 1, endLine: 36,
    extraTabs: [{ filePath: 'frontend/app/gen-ui-interrupt/page.tsx', startLine: 1, endLine: 46 }],
    prompt: 'Hi! Who are you?',
  },
  {
    id: 'use-interrupt', name: 'Human in the Loop - Pausing the Agent for Input (useInterrupt)', videoName: 'UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: 'gen-ui-interrupt',
    ideFile: 'backend/c/interrupt_agent.py', startLine: 1, endLine: 36,
    extraTabs: [{ filePath: 'frontend/app/gen-ui-interrupt/page.tsx', startLine: 1, endLine: 46 }],
    prompt: 'Hello there, introduce yourself.',
  },
  {
    id: 'headless-interrupts', name: 'Human in the Loop - Headless Interrupts', videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: 'interrupt-headless',
    ideFile: 'frontend/app/interrupt-headless/page.tsx', startLine: 1, endLine: 53,
    extraTabs: [{ filePath: 'backend/c/interrupt_agent.py', startLine: 1, endLine: 36 }],
    prompt: 'Book a call with sales.', // sent by the page's own "Book call" button
  },
  {
    id: 'governed-actions', name: 'Human in the Loop - Governed Action Approval UI', videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: 'human-in-the-loop/governed-actions',
    ideFile: 'frontend/app/human-in-the-loop/governed-actions/governed.tsx', startLine: 1, endLine: 90,
    extraTabs: [
      { filePath: 'backend/c/governed_actions.py', startLine: 1, endLine: 49 },
      { filePath: 'frontend/app/human-in-the-loop/governed-actions/page.tsx', startLine: 1, endLine: 18 },
    ],
    prompt: 'Send an email to alex@example.com with the subject "Lunch" saying see you at noon.',
  },
  {
    id: 'webmcp', name: 'Interactivity - WebMCP', videoName: 'WebMCP',
    docPath: 'webmcp', route: 'webmcp',
    ideFile: 'frontend/app/webmcp/OrderSearch.tsx', startLine: 1, endLine: 35,
    extraTabs: [{ filePath: 'frontend/app/webmcp/page.tsx', startLine: 1, endLine: 22 }],
    prompt: 'Which of my orders are shipped?',
  },
];
