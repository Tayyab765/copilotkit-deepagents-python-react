// Doc: https://docs.copilotkit.ai/deepagents/human-in-the-loop/headless ("Use useInterrupt without the chat"),
// verbatim; plus ADDED imports and a page that mounts the panel.
"use client"; // ADDED: App Router page using hooks needs a client boundary

import { CopilotKit, useAgent, useCopilotKit, useInterrupt } from "@copilotkit/react-core/v2"; // ADDED: the snippet shows no imports

const SLOTS = [
  { iso: "2026-11-03T15:00:00Z", label: "Tue 3 PM" },
  { iso: "2026-11-04T10:00:00Z", label: "Wed 10 AM" },
];

function HeadlessInterruptPanel() {
  const { copilotkit } = useCopilotKit();
  const { agent } = useAgent({ agentId: "interrupt-headless" });

  const kickOff = (prompt: string) => {
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content: prompt });
    void copilotkit.runAgent({ agent });
  };

  const interruptElement = useInterrupt({
    agentId: "interrupt-headless",
    renderInChat: false,
    render: ({ interrupt, resolve, cancel }) => (
      <div>
        <p>Pick a slot for {interrupt?.message ?? "a call"}:</p>
        {SLOTS.map((s) => (
          <button key={s.iso} onClick={() => resolve({ chosen_time: s.iso, chosen_label: s.label })}>
            {s.label}
          </button>
        ))}
        <button onClick={() => cancel()}>Cancel</button>
      </div>
    ),
  });

  if (interruptElement) {
    return interruptElement;
  }

  return <button onClick={() => kickOff("Book a call with sales.")}>Book call</button>;
}

// ADDED: the page gives no provider, page or agent; the panel on the useInterrupt page's Deep Agent
// (CHANGED: agent "interrupt-headless" -> backend/c interrupt_agent).
export default function HeadlessInterruptRoute() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="interrupt-headless">
      <main style={{ padding: 24 }}>
        <HeadlessInterruptPanel />
      </main>
    </CopilotKit>
  );
}
