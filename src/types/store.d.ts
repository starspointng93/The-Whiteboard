// ============================================================================
// APPLICATION STATE TYPES
// ============================================================================

import { IAuthState } from "./auth";
import { IProjectState } from "./project";
import { ICanvasState } from "./canvas";
import { IToolState } from "./tools";
import { IHistoryState } from "./history";
import { IUIState } from "./ui";

export interface IRootState {
  auth: IAuthState;
  projects: IProjectState;
  canvas: ICanvasState;
  tools: IToolState;
  history: IHistoryState;
  ui: IUIState;
}

