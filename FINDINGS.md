# Findings: CopilotKit docs, Deep Agents (Python) + React

Open doc defects for https://docs.copilotkit.ai/deepagents (React pages, Python agent tabs), found by following each page verbatim in this harness.

Stack: `@copilotkit/react-core` 1.90.2, `@copilotkit/runtime` 1.90.2, `@ag-ui/client` 1.0.5 as the doc pins it (since 2026-12-17), Next.js 16.4.5, React 19.3.0 · `deepagents` 0.7.43, `copilotkit` 0.1.97, `langgraph-cli[inmem]`, `ag-ui-langgraph`, `langchain-openai` (versions in `backend/uv.lock`) · Node 26.7.0, npm 11, Python 3.13 (uv) · Microsoft Windows 11 Pro · docs snapshot 2026-11-30. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

Statuses in `assignment.json` marked `"probed": false` are not yet confirmed by a probe run.

### [CopilotChat](https://docs.copilotkit.ai/deepagents/prebuilt-components/chat)

**#1** No code example for Deep Agents.
- **Doc:** "Not available for Langchain DeepAgents yet. The code on this page comes from the showcase's `agentic-chat` demo, and Langchain DeepAgents doesn't have it yet." Then, under "Code example": "A component that renders the chat. useAgenticChatSuggestions is a demo hook that wraps useConfigureSuggestions to add starter suggestions:"
- **Result:** nothing follows; the only code on the page is `import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";` and the styles import. The route renders the chat with an `ADDED:` line.

### [CopilotSidebar](https://docs.copilotkit.ai/deepagents/prebuilt-components/sidebar)

**#2** No code example for Deep Agents.
- **Doc:** "The example below opens the sidebar by default and targets a named agent:"
- **Result:** no example follows, only the two import lines; `<MainContent />` and `<Suggestions />` are mentioned but never shown.

### [CopilotPopup](https://docs.copilotkit.ai/deepagents/prebuilt-components/popup)

**#3** No code example for Deep Agents.
- **Doc:** "The example below opens the popup by default and customizes the input placeholder via labels:"
- **Result:** no example follows, only the two import lines.

### [Headless UI](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/headless-ui)

**#4** The page gives no code.
- **Doc:** "Not available for Langchain DeepAgents yet. This sample comes from the showcase's `headless-simple` demo, and Langchain DeepAgents doesn't have it yet." (Minimal example, twice); the Complete example's `MessageList`, per-role dispatch, tool-call and bubble sections are empty.
- **Result:** there is nothing to build: no message list, composer or hook code.

### [Voice](https://docs.copilotkit.ai/deepagents/voice)

**#5** The page gives no code.
- **Doc:** "If the snippet renders `<VoiceChat />`, that is a demo wrapper…" and "Create the service only when its API key is set…:"
- **Result:** no snippet anywhere on the page: no runtime route, transcription service or frontend code.

### [Reasoning](https://docs.copilotkit.ai/deepagents/generative-ui/reasoning)

**#6** `ReasoningBlock` and the agent are never shown.
- **Doc:** "Import the slot type and your component in page.tsx:" with `import { ReasoningBlock } from "./reasoning-block";`, and "Replace ReasoningBlock with your own component."
- **Result:** the `page.tsx` and `reasoning-block.tsx` tabs show no code, the default-rendering sample is a "Not available for Langchain DeepAgents yet" banner, and no reasoning-capable Deep Agent is given.

### [Components and surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components) (⚠️)

**#7** The step 2 runtime run fails without a thread id; the Deep Agent path has no agent code.
- **Doc:** step "Add the runtime and an agent": `const agent = new BuiltInAgent({ type: "tanstack", factory: ({ input, abortController }) => { ... return chat({ adapter: openaiText("gpt-6-luna"), ... }) } })`, and "Already have CopilotKit running? Do step 3 only. … For a LangGraph Python agent, add `CopilotKitMiddleware`."
- **Result:** with the step 2 route, runs fail with "chat() needs a threadId" until a `threadId` is passed in the route; for a Deep Agent the page only says "add CopilotKitMiddleware" (the harness uses the Frontend Tools page's `create_deep_agent` + `CopilotKitMiddleware()` agent, `ADDED:`). Not yet reproduced by a probe here.

### [Fixed Schema A2UI](https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema)

**#8** The schema file, the catalog and a runnable agent are never shown, and the page's own pieces don't work together.
- **Doc:** "Save the schema as JSON … or write it by hand" gives only the path `flight_schema.json`; the definitions / renderers / catalog steps show no code, while `app/page.tsx` imports `{ catalog } from "./a2ui/catalog"`; `agent = create_deep_agent(tools=[search_flights, ...], ...)` names no model.
- **Error (catalog id):** with `a2ui={{ catalog }}` and `createCatalog(..., { includeBasicCatalog: true })` as the page describes, the card fails with "A2UI render error: Catalog not found: https://a2ui.org/specification/v0_9/basic_catalog.json". The page's `a2ui.create_surface(SURFACE_ID)` asks for the basic catalog, and passing a custom catalog replaces it. The page never mentions a catalog id.
- **Error (zod):** `npm install @copilotkit/a2ui-renderer zod` installs zod 4. The page's `DynamicStringSchema` then fails with `Invalid element at key "text": expected a Zod schema`, and a hand-written `{ path }` union renders the card with no airports, airline or price.
- **Confirmed by harness (2026-12-21, since removed; the route shows the error):** with a hand-written schema, model and catalog (`ADDED:`), `catalogId: basicCatalog.id` and `zod/v3`, the card showed SFO → JFK, United Airlines and $289 (`@copilotkit/a2ui-renderer` 1.93.1). The page's `a2ui_fixed_schema.py`, provider and runtime snippets are unchanged apart from the runtime path.

### [Agent Read-Only Context](https://docs.copilotkit.ai/deepagents/shared-state/agent-readonly)

**#9** The page gives no code.
- **Doc:** "Not available for Langchain DeepAgents yet."
- **Result:** no `useAgentContext` snippet and no agent: nothing to build.

### [Sub-Agents](https://docs.copilotkit.ai/deepagents/multi-agent/subagents)

**#10** The page gives no code.
- **Doc:** "Not available for Langchain DeepAgents yet. The code on this page comes from the showcase's `subagents` demo", then "Define one agent per role, each with its own system prompt:" and "On the frontend, the delegation log is a reactive render of the `delegations` slot."
- **Result:** no supervisor, sub-agent, delegation tool or frontend code follows any of these sentences.

### [Agent Config](https://docs.copilotkit.ai/deepagents/agent-config)

**#11** The page gives no code (linked from Inspector).
- **Doc:** "Most agents read the config from the context that the UI publishes with useAgentContext… Change the tone in your UI and send a message."
- **Result:** no UI, agent or runtime code on the page.

### [Headless Interrupts](https://docs.copilotkit.ai/deepagents/human-in-the-loop/headless)

**#37** Not working for the Python Deep Agent (team doc, 2026-12-20; was ✅).
- **Doc:** "Not available for Langchain DeepAgents yet."
- **Result:** the team doc marks the Python (React) column ❌ Not Working; the JS column stays ✅. Not yet confirmed by a probe run here (`"probed": false`).

## Minor notes

- **#12** Quickstart (Deep Agent tab, Python): the start step runs `npx @langchain/langgraph-cli dev --port 8123 --no-browser` for a Python agent; the Python `langgraph-cli[inmem]` install is never named. The harness runs the Python CLI's `langgraph dev`.
- **#13** Quickstart (FastAPI tab): `main.py` never loads `.env`, so `OPENAI_API_KEY` is not set with the doc's `uv run main.py`; the harness starts it with `uv run --env-file .env main.py`.
- **#14** `CopilotKitProvider`'s `Date.now()` triggers the Next.js unstable-value issue on every route (badge hidden, `devIndicators: false`).
- **#15** Frontend Tools: step 1's `agent.py` uses `SYSTEM_PROMPT` before step 2 defines it; the system prompt talks about `render_bar_chart` while the page's tool is `sayHello`; the "blue gradient" check refers to a tool the page doesn't show.
- **#16** Components as Tools: "Pass the schema and your component to useComponent:" has no code after it and `BarChart` is never shown (both `ADDED:`); `SYSTEM_PROMPT` is used before it is defined.
- **#17** Tool Call Rendering: `get_weather` returns a plain string, so `WeatherCard` shows "--" for its fields; the default and custom catch-all sections show no code for Deep Agents.
- **#18** State Rendering / Shared State / State Streaming: the frontend snippets use `agentId: "sample_agent"` (the quickstart agent, which has none of these state keys) and show no provider or chat; State Rendering's "ask the agent to write a short poem … updates `document`" doesn't match its `language` agent.
- **#19** Programmatic Control: the page never says where to mount `AgentTrigger` or which `agentId` to pass.
- **#20** CSS Customization: "Here's the user message bubble block from that file:" is followed by no code; the `.my-chat` wrapper is never shown.
- **#21** Slots: the welcome screen, assistant message and disclaimer slot sections have no code.
- **#22** Reasoning Messages: the Custom Content snippet uses `CopilotChat` without importing it; with no reasoning Deep Agent on the page the 🧠 / "Thinking…" header never appears.
- **#23** Threads Drawer: the provider has no `agentId`, so it asks for a `default` agent the quickstart never registers.
- **#24** Headless Threads: the `server.ts` snippet uses undefined `agent` / `verifyAppSession`; `App.tsx` never imports `ThreadSidebar`.
- **#25** Multimodal Attachments: `agentId="my-agent"` is never registered by any step.
- **#26** Dynamic Schema A2UI: the definitions, renderers, catalog and provider steps are empty for Deep Agents; the agent runs on the basic catalog.
- **#27** JSON Render: "Copy catalog.ts and registry.tsx": neither is shown, nor `parseSpec` or an agent (all `ADDED:`).
- **#28** Hashbrown: `HashBrownDashboard`, the UI kit and the agent are never shown (all `ADDED:`).
- **#29** MCP Apps: the in-memory "Add your MCP server to mcpApps.servers" snippet is empty; the only runtime shown uses Intelligence and a Built-in Agent (the harness points it at the quickstart Deep Agent).
- **#30** Open Generative UI: the `openGenerativeUI` runtime snippet, the `<CopilotChat />` page and the `sandboxFunctions` provider snippet show no code for Deep Agents (built from the page's text, `ADDED:`).
- **#31** Headless Interrupts / Governed Action Approval UI: neither page gives an agent or a page around its snippets (the useInterrupt page's agent and a `create_deep_agent` around `send_email` are `ADDED:`); the `useHeadlessInterrupt` hook section shows no code.
- **#32** HITL Overview: the `useHumanInTheLoop` pattern ("The sample imports `TimePickerCard` from its own file") shows no code for Deep Agents; only the `useInterrupt` steps carry code.
- **#35** Render agent state in your app: the page's provider has no `agent` and `Canvas` calls `useAgent()` with no id, so it looks for a `default` agent the quickstart never registers; the harness copy sets `agent="sample_agent"`.
- **#36** Open, close, and feedback: `<CopilotSidebar defaultOpen={false} />` does not stay closed: the sidebar renders closed, then opens itself about 1 s after load (two probes, `@copilotkit/react-core` 1.93.0). The page's controlled `open` / `onOpenChange` keeps it closed, and the open/close buttons and thumbs feedback work.

## Build-only

- **#33 (resolved 2026-12-17)** The quickstart now pins `@ag-ui/client@1.0.5`, the version `@copilotkit/runtime` uses; the finding is closed. Was: "Version `1.0.2` matches the one `@copilotkit/runtime` uses" is stale; the runtime uses `@ag-ui/client` 1.0.5, so `HttpAgent` / `LangGraphAgent` fail `tsc` against `AbstractAgent` (`_threadId` missing) in every runtime route, and `useAgent` agents in `AgentTrigger` / the headless interrupt panel hit the same mismatch.
- **#34** Governed Action Approval UI: `governed.tsx` fails `tsc` (the `useInterrupt` render may return `null`; a call passes 1 argument where 2-3 are expected).
