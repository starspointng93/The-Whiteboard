// ============================================================================
// APPLICATION CONSTANTS
// ============================================================================

import type { Size } from "./common";
import type { IBrushTool, IShapeTool, ITextTool, IEraserTool } from "./tools";

// Canvas defaults
export const DEFAULT_CANVAS_SIZE: Size = { width: 1920, height: 1080 };
export const DEFAULT_ZOOM = 1;
export const MIN_ZOOM = 0.1;
export const MAX_ZOOM = 10;
export const DEFAULT_GRID_SIZE = 20;
export const MAX_HISTORY_SIZE = 100;

// Default tool settings
export const DEFAULT_BRUSH_TOOL: IBrushTool = {
  color: "#000000",
  strokeWidth: 2,
  lineCap: "round",
  lineJoin: "round",
};

export const DEFAULT_SHAPE_TOOL: IShapeTool = {
  shapeType: "rectangle",
  fill: "transparent",
  stroke: "#000000",
  strokeWidth: 2,
};

export const DEFAULT_TEXT_TOOL: ITextTool = {
  fontSize: 16,
  fontFamily: "Arial",
  color: "#000000",
  fontWeight: "normal",
  fontStyle: "normal",
  textAlign: "left",
};

export const DEFAULT_ERASER_TOOL: IEraserTool = {
  size: 10,
};
