/**
 * One entry per tested doc page of https://docs.copilotkit.ai/deepagents, in the order
 * the clips are numbered. docUrl, demoUrl and the filename are derived from project.config.ts.
 * The quickstart (Deep Agent and FastAPI tabs) is defined here; the other pages live in pages-a.ts,
 * pages-b.ts, pages-b2.ts and pages-c.ts.
 *
 * Every demo route is served from the root of the app (demoSuffix is ''), because this harness
 * puts each doc page on its own route rather than a `/demo-chat` sub-page.
 *
 * Not registered: Intelligence, Backend and Deploy pages (out of scope), and pages that give no code to
 * build a demo from (see assignment.json).
 */
import { definePages } from '../core/types';
import { PAGES_A } from './pages-a';
import { PAGES_B } from './pages-b';
import { PAGES_B2 } from './pages-b2';
import { PAGES_C } from './pages-c';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {};

export const PAGES = definePages([
  {
    id: 'quickstart', name: 'Quickstart (Deep Agent tab)', videoName: 'Quickstart',
    docPath: 'quickstart', route: 'quickstart', // HARNESS: the doc's app/page.tsx is app/quickstart/page.tsx; / is the harness landing page
    ideFile: 'backend/a/main.py', startLine: 1, endLine: 14,
    extraTabs: [
      { filePath: 'backend/a/langgraph.json', startLine: 1, endLine: 11 },
      { filePath: 'frontend/app/api/copilotkit/[[...slug]]/route.ts', startLine: 1, endLine: 43 },
      { filePath: 'frontend/app/providers.tsx', startLine: 1, endLine: 12 },
      { filePath: 'frontend/app/layout.tsx', startLine: 1, endLine: 18 },
      { filePath: 'frontend/app/quickstart/page.tsx', startLine: 1, endLine: 27 },
    ],
    prompt: 'What is the weather in Paris?',
  },
  {
    id: 'quickstart-fastapi', name: 'Quickstart (FastAPI tab)', videoName: 'QuickstartFastAPI',
    docPath: 'quickstart', route: 'quickstart-fastapi',
    ideFile: 'backend/main.py', startLine: 1, endLine: 43,
    extraTabs: [
      { filePath: 'frontend/app/api/copilotkit-fastapi/[[...slug]]/route.ts', startLine: 1, endLine: 36 },
      { filePath: 'frontend/app/quickstart-fastapi/page.tsx', startLine: 1, endLine: 38 },
    ],
    prompt: 'What is the weather in Paris?',
  },
  ...PAGES_A,
  ...PAGES_B,
  ...PAGES_B2,
  ...PAGES_C,
]);
