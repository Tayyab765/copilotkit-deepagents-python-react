// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema ("Pass the catalog to the provider",
// app/page.tsx), verbatim; harness edits tagged ADDED / CHANGED.
"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2"; // ADDED: import the snippet leaves out, and the chat
import { catalog } from "./a2ui/catalog";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-a2ui-fixed" a2ui={{ catalog }}>{/* CHANGED: own runtime path (doc: "/api/copilotkit") */}
      <div style={{ height: "100vh" }}>{/* ADDED: the chat, in place of the doc's {children} */}
        <CopilotChat agentId="a2ui-fixed-schema" className="h-full" />
      </div>
    </CopilotKit>
  );
}
