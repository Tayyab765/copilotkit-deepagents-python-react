// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema ("Turn off tool injection on the
// runtime", app/api/copilotkit/route.ts), verbatim; harness edits tagged ADDED / CHANGED.
import { CopilotRuntime, createCopilotRuntimeHandler, InMemoryAgentRunner } from "@copilotkit/runtime/v2"; // ADDED: imports
import { LangGraphAgent } from "@copilotkit/runtime/langgraph"; // ADDED: `agent` is never defined on the page

// ADDED: `agent` = the page's Deep Agent (backend/b/a2ui_fixed/main.py, graph a2ui_fixed).
const agent = new LangGraphAgent({
  deploymentUrl: "http://localhost:8243", // CHANGED: group B LangGraph server (never 8000)
  graphId: "a2ui_fixed",
  langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
});

const runtime = new CopilotRuntime({
  agents: { "a2ui-fixed-schema": agent },
  a2ui: { injectA2UITool: false, agents: ["a2ui-fixed-schema"] },
  runner: new InMemoryAgentRunner(), // ADDED: as in the quickstart route
});

// ADDED: handler and exports as in the quickstart route.
const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-a2ui-fixed", // CHANGED: own path so the quickstart runtime stays as is (doc: "/api/copilotkit")
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
