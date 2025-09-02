// ============================================================================
// HISTORY & COMMAND TYPES
// ============================================================================

import { ID, Timestamp } from "./common";
import { ICanvasElement } from "./canvas";

export interface IHistoryState {
  past: ICanvasElement[][];
  present: ICanvasElement[];
  future: ICanvasElement[][];
  maxHistorySize: number;
}

export interface ICommand {
  id: ID;
  type: string;
  data: any;
  timestamp: Timestamp;
  execute: () => void;
  undo: () => void;
}

