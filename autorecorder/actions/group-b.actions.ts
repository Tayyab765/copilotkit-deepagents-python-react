/**
 * Page actions for group B1 (generative UI: tool-based, tool rendering, state rendering, JSON Render,
 * Hashbrown, MCP Apps, Open Generative UI) of docs.copilotkit.ai/deepagents. Merged into ACTION_MAP in index.ts.
 * Pages not listed here run the standard prompt-and-reply take.
 */
import { type PageActionHandler } from '../core/types';
import { checkpoint } from '../core/timeline';
import { sleep } from '../core/overlays/cursor';
import { glideClick } from '../core/glide-click';
import {
  runOpenGenUiAction,
  runPromptOrError,
} from './deepagents.actions';

/**
 * State Rendering: the page's YourMainContent toggles `language` with agent.setState; the agent exposes it
 * (expose_state=["language"]) and must answer in it. Click "Toggle Language" (english -> spanish), then ask.
 */
export const stateRenderingTake: PageActionHandler = async (page, config, root, ctx) => {
  const toggle = page.getByRole('button', { name: 'Toggle Language' });
  await toggle.waitFor({ state: 'visible', timeout: 60000 });
  await sleep(1500);
  await glideClick(page, toggle);
  await sleep(1500);
  const shown = await page.getByText('Language: spanish').isVisible().catch(() => false);
  void checkpoint('state', 'UI shows "Language: spanish" after the toggle', async () => (shown ? 'Language: spanish' : null));
  if (!shown) { ctx.fail('Clicking "Toggle Language" did not change the shown language to spanish.'); return; }
  let failed = false;
  await runPromptOrError(page, config, root, { ...ctx, fail: (m: string) => { failed = true; ctx.fail(m); } });
  if (failed) return;
  const reply = await page.evaluate(() => {
    const els = document.querySelectorAll('.copilotKitAssistantMessage, [data-message-role="assistant"]');
    return (els[els.length - 1] as HTMLElement | undefined)?.innerText ?? '';
  }).catch(() => '');
  const spanish = /\b(hola|la|el|luna|es|que|una|te|en|y|tu|llamas|debo|español)\b/i.test(reply) && !/\b(the|hello)\b/i.test(reply);
  void checkpoint('language', 'agent answered in spanish (the state the UI wrote)', async () => (spanish ? reply.slice(0, 80) : null));
  if (!spanish) ctx.fail(`The agent did not answer in spanish after the UI set language=spanish (reply: ${JSON.stringify(reply.slice(0, 120))}).`);
  await sleep(2000);
};

/**
 * JSON Render / Hashbrown: the answer is rendered by the page's assistantMessage slot (no assistant bubble,
 * no A2UI surface). Wait for the dashboard parts the route renders (data-testid metric-card / bar-chart /
 * pie-chart / deal-card).
 */
const DASHBOARD_SEL = '[data-testid="metric-card"], [data-testid="bar-chart"], [data-testid="pie-chart"], [data-testid="deal-card"]';
const dashboardTake: PageActionHandler = async (page, config, _root, ctx) => {
  const input = page.locator('textarea:visible, [contenteditable="true"]:visible').first();
  await input.waitFor({ state: 'visible', timeout: 60000 });
  await sleep(2000);
  await glideClick(page, input);
  await sleep(300);
  await page.keyboard.type(config.prompt, { delay: 45 });
  await sleep(400);
  if (!(await input.inputValue().catch(() => config.prompt)).trim()) await input.fill(config.prompt);
  await page.keyboard.press('Enter');
  const shown = await page.locator(DASHBOARD_SEL).first().waitFor({ state: 'visible', timeout: 180000 }).then(() => true).catch(() => false);
  if (shown) await sleep(6000); // let the rest of the dashboard stream in
  const parts = await page.locator(DASHBOARD_SEL).count().catch(() => 0);
  void checkpoint('dashboard', 'dashboard components rendered from the agent JSON', async () => (parts ? `${parts} component(s)` : null));
  if (!parts) ctx.fail('No dashboard component rendered from the agent reply (the JSON never became UI).');
  await sleep(2000);
};

export const GROUP_B_ACTIONS: Record<string, PageActionHandler> = {
  // The chart / tool card can land before (or instead of) assistant text: take the reply or the error.
  'tool-based': runPromptOrError,
  'tool-rendering': runPromptOrError,
  'mcp-apps': runPromptOrError,
  // Answers are rendered UI (dashboard spec / hashbrown envelope), not plain assistant text.
  'json-render': dashboardTake,
  hashbrown: dashboardTake,
  'state-rendering': stateRenderingTake,
  // Agent-authored UI in a sandboxed iframe; waits for the whole run.
  'open-generative-ui': runOpenGenUiAction,
  'open-generative-ui-advanced': runOpenGenUiAction,
};
