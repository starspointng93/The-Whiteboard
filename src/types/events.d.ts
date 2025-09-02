// ============================================================================
// EVENT TYPES
// ============================================================================

import { Position } from "./common";

export interface ICanvasEvent {
  type: "mousedown" | "mousemove" | "mouseup" | "click" | "dblclick";
  position: Position;
  pressure?: number;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
}

export interface IKeyboardEvent {
  key: string;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  metaKey: boolean;
}

