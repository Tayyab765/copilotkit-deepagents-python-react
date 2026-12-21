/**
 * Group B2 page actions (Components and surfaces, A2UI) of docs.copilotkit.ai/deepagents.
 * Merged into ACTION_MAP by actions/index.ts. Generic takes live in ./deepagents.actions.
 */
import { type PageActionHandler } from '../core/types';
import { runA2uiDynamicAction, runA2uiFixedAction, runGenuiAction, runKeyboardSendAction } from './deepagents.actions';

/** Keys are page ids from config/pages-b2.ts. */
export const GROUP_B2_ACTIONS: Record<string, PageActionHandler> = {
  // Components and surfaces: answers with a surface (often no assistant text): keyboard send + surface check.
  components: runKeyboardSendAction,
  'components-surfaces': runKeyboardSendAction,
  'components-catalogs': runKeyboardSendAction,
  'components-standard-catalog': runKeyboardSendAction,
  'components-theming': runKeyboardSendAction,
  'components-transports': runKeyboardSendAction,
  'components-markdown-mode': runKeyboardSendAction,
  'components-from-a2ui': runKeyboardSendAction,
  'components-state-actions': runGenuiAction,
  // A2UI (v0.9): the surface must render without A2UI render errors.
  a2ui: runA2uiDynamicAction,
  'a2ui-dynamic': runA2uiDynamicAction,
  'a2ui-fixed': runA2uiFixedAction, // and the card's values must be filled in
  'a2ui-styling': runA2uiDynamicAction, // themes the Dynamic Schema surfaces
  'a2ui-advanced': runA2uiDynamicAction,
};
