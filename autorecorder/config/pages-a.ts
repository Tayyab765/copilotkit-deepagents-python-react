/**
 * Group A pages (prebuilt components, look and feel, threads, frontend tools, ...) of
 * https://docs.copilotkit.ai/deepagents. Spread into PAGES in pages.config.ts.
 * Graphs: backend/a/langgraph.json (`langgraph dev` on port 8242); agent names: frontend/harness/agents-a.ts.
 * No entry (the page gives no code to build a demo from): custom-look-and-feel/headless-ui,
 * generative-ui/reasoning, voice, agent-config.
 */
export const PAGES_A = [
  {
    id: 'prebuilt-chat', name: 'Prebuilt Components - Chat', videoName: 'PrebuiltChat',
    docPath: 'prebuilt-components/chat', route: 'agentic-chat',
    ideFile: 'frontend/app/agentic-chat/page.tsx', startLine: 1, endLine: 16,
    prompt: 'Tell me a joke about developers.',
  },
  {
    id: 'prebuilt-sidebar', name: 'Prebuilt Components - Sidebar', videoName: 'PrebuiltSidebar',
    docPath: 'prebuilt-components/sidebar', route: 'prebuilt-sidebar',
    ideFile: 'frontend/app/prebuilt-sidebar/page.tsx', startLine: 1, endLine: 18,
    prompt: 'Say hi!',
  },
  {
    id: 'prebuilt-popup', name: 'Prebuilt Components - Popup', videoName: 'PrebuiltPopup',
    docPath: 'prebuilt-components/popup', route: 'prebuilt-popup',
    ideFile: 'frontend/app/prebuilt-popup/page.tsx', startLine: 1, endLine: 22,
    prompt: 'Say hi from the popup!',
  },
  {
    id: 'chat-controls', name: 'Prebuilt Components - Chat Controls', videoName: 'ChatControls',
    // Doc order: open-state (the take starts here), then programmatic and feedback (runChatControlsAction).
    docPath: 'prebuilt-components/chat-controls', route: 'prebuilt-components/chat-controls/open-state',
    ideFile: 'frontend/app/prebuilt-components/chat-controls/open-state/page.tsx', startLine: 1, endLine: 19,
    extraTabs: [
      { filePath: 'frontend/app/prebuilt-components/chat-controls/programmatic/page.tsx', startLine: 1, endLine: 47 },
      { filePath: 'frontend/app/prebuilt-components/chat-controls/feedback/page.tsx', startLine: 1, endLine: 32 },
    ],
    prompt: 'Give me a link to the React docs and a short heading.', // feedback route: the reply the thumbs rate
  },
  {
    id: 'programmatic-control', name: 'Programmatic Control', videoName: 'ProgrammaticControl',
    docPath: 'programmatic-control', route: 'programmatic-control',
    ideFile: 'frontend/app/programmatic-control/AgentTrigger.tsx', startLine: 1, endLine: 39,
    extraTabs: [{ filePath: 'frontend/app/programmatic-control/page.tsx', startLine: 1, endLine: 20 }],
    prompt: 'Say hi in five words.',
  },
  {
    id: 'css', name: 'Custom Look and Feel - CSS', videoName: 'CSS',
    docPath: 'custom-look-and-feel/css', route: 'chat-customization-css',
    ideFile: 'frontend/app/chat-customization-css/page.tsx', startLine: 1, endLine: 23,
    extraTabs: [{ filePath: 'frontend/app/chat-customization-css/globals.css', startLine: 1, endLine: 47 }],
    prompt: 'Hi! In one sentence, what can you do?',
  },
  {
    id: 'slots', name: 'Custom Look and Feel - Slots', videoName: 'Slots',
    docPath: 'custom-look-and-feel/slots', route: 'chat-slots',
    ideFile: 'frontend/app/chat-slots/page.tsx', startLine: 1, endLine: 21,
    extraTabs: [
      { filePath: 'frontend/app/chat-slots/custom-components/page.tsx', startLine: 1, endLine: 31 },
      { filePath: 'frontend/app/chat-slots/tool-calls/page.tsx', startLine: 1, endLine: 32 },
    ],
    prompt: 'Write a short sonnet about AI.',
  },
  {
    id: 'markdown', name: 'Custom Look and Feel - Markdown', videoName: 'Markdown',
    docPath: 'custom-look-and-feel/markdown', route: 'custom-look-and-feel/markdown/tags',
    ideFile: 'frontend/app/custom-look-and-feel/markdown/tags/page.tsx', startLine: 1, endLine: 38,
    prompt: 'Reply with a markdown h2 heading and a link to https://react.dev',
  },
  {
    id: 'reasoning-messages', name: 'Custom Look and Feel - Reasoning Messages', videoName: 'ReasoningMessages',
    docPath: 'custom-look-and-feel/reasoning-messages', route: 'reasoning-custom',
    ideFile: 'frontend/app/reasoning-custom/page.tsx', startLine: 1, endLine: 44,
    extraTabs: [
      { filePath: 'frontend/app/reasoning-custom/content/page.tsx', startLine: 1, endLine: 35 },
      { filePath: 'frontend/app/reasoning-custom/render-prop/page.tsx', startLine: 1, endLine: 33 },
    ],
    prompt: 'What is 17 times 23? Think step by step.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'multimodal', name: 'Multimodal Attachments', videoName: 'Multimodal',
    docPath: 'multimodal-attachments', route: 'multimodal',
    ideFile: 'frontend/app/multimodal/page.tsx', startLine: 1, endLine: 18,
    prompt: 'What kinds of files can you read?',
  },
  {
    id: 'prebuilt-components-copilot-threads-drawer', name: 'Prebuilt Components - Threads Drawer', videoName: 'ThreadsDrawer',
    docPath: 'prebuilt-components/copilot-threads-drawer', route: 'threads-drawer',
    ideFile: 'frontend/app/threads-drawer/page.tsx', startLine: 1, endLine: 24,
    extraTabs: [{ filePath: 'frontend/app/api/copilotkit-intelligence/[[...slug]]/route.ts', startLine: 1, endLine: 41 }],
    prompt: 'Say hi in five words.',
  },
  {
    id: 'headless-threads', name: 'Headless Threads', videoName: 'HeadlessThreads',
    docPath: 'headless-threads', route: 'headless-threads',
    ideFile: 'frontend/app/api/copilotkit-threads/[[...slug]]/route.ts', startLine: 1, endLine: 50,
    extraTabs: [
      { filePath: 'frontend/app/headless-threads/ThreadSidebar.tsx', startLine: 1, endLine: 39 },
      { filePath: 'frontend/app/headless-threads/App.tsx', startLine: 1, endLine: 18 },
      { filePath: 'frontend/app/headless-threads/page.tsx', startLine: 1, endLine: 18 },
    ],
    prompt: 'Say hi in five words.',
  },
  {
    id: 'frontend-tools', name: 'Frontend Tools', videoName: 'FrontendTools',
    docPath: 'frontend-tools', route: 'frontend-tools',
    ideFile: 'backend/a/frontend_tools.py', startLine: 1, endLine: 23,
    extraTabs: [{ filePath: 'frontend/app/frontend-tools/page.tsx', startLine: 1, endLine: 34 }],
    // The page's own check: "Ask the agent: Say hello to Ada. The browser shows an alert with Hello, Ada!"
    prompt: 'Say hello to Ada.',
    demo: { alert: { missing: 'No "Hello, Ada!" alert: the agent never called the sayHello frontend tool.' } },
  },
];
