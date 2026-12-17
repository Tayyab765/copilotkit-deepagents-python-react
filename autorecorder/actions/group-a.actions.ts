/**
 * Group A page actions (page id -> take). Pages not listed run the standard prompt-and-reply take.
 * Merged into ACTION_MAP by actions/index.ts.
 */
import { type PageActionHandler } from '../core/types';
import {
  runAgentTriggerAction,
  runChatControlsAction,
  runHeadlessThreadsAction,
  runThreadsDrawerAction,
  SCRIPTED,
} from './deepagents.actions';

export const GROUP_A_ACTIONS: Record<string, PageActionHandler> = {
  'prebuilt-components-copilot-threads-drawer': runThreadsDrawerAction,
  'headless-threads': runHeadlessThreadsAction,
  'programmatic-control': runAgentTriggerAction, // clicks the page's "Run agent" button
  // Open, close, and feedback: open-state -> programmatic -> feedback routes, each feature clicked and checked.
  'chat-controls': runChatControlsAction,
  multimodal: SCRIPTED.multimodal, // attach a file, then a prompt
};
