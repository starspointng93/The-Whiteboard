// ============================================================================
// APPLICATION CONSTANTS
// ============================================================================

import type {
  Size,
  IBrushTool,
  IShapeTool,
  ITextTool,
  IEraserTool,
} from "../types";

// Canvas defaults
export const DEFAULT_CANVAS_SIZE: Size = { width: 1920, height: 1080 };
export const DEFAULT_ZOOM = 1;
export const MIN_ZOOM = 0.1;
export const MAX_ZOOM = 10;
export const ZOOM_STEP = 0.1;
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

// Color palette constants
export const COLOR_PALETTE = [
  // Basic colors
  "#000000",
  "#FFFFFF",
  "#FF0000",
  "#00FF00",
  "#0000FF",
  "#FFFF00",
  "#FF00FF",
  "#00FFFF",
  // Grays
  "#808080",
  "#C0C0C0",
  "#404040",
  "#606060",
  "#A0A0A0",
  "#E0E0E0",
  "#202020",
  "#F0F0F0",
  // Reds
  "#FF6B6B",
  "#FF8E8E",
  "#FFB3B3",
  "#FF4757",
  "#FF3838",
  "#FF6348",
  "#FF7675",
  "#FD79A8",
  // Blues
  "#4ECDC4",
  "#45B7D1",
  "#96CEB4",
  "#74B9FF",
  "#0984E3",
  "#6C5CE7",
  "#A29BFE",
  "#00B894",
  // Greens
  "#55A3FF",
  "#26DE81",
  "#2ED573",
  "#20BF6B",
  "#01A3A4",
  "#2C2C54",
  "#40407A",
  "#706FD3",
  // Yellows/Oranges
  "#FFA726",
  "#FF9F43",
  "#FFCA28",
  "#FFD54F",
  "#FFEB3B",
  "#FFC107",
  "#FF8F00",
  "#F57F17",
  // Purples/Pinks
  "#8E44AD",
  "#9B59B6",
  "#BB6BD9",
  "#E17055",
  "#E84393",
  "#F368E0",
  "#FF6B9D",
  "#C44569",
];

// Brush tool constants
export const MIN_BRUSH_SIZE = 1;
export const MAX_BRUSH_SIZE = 50;
export const BRUSH_SIZE_STEP = 1;

// Eraser tool constants
export const MIN_ERASER_SIZE = 5;
export const MAX_ERASER_SIZE = 200;
export const ERASER_SIZE_STEP = 5;

// Additional app-specific constants
export const APP_NAME = "Whiteboard";
export const APP_VERSION = "1.0.0";

// UI Constants
export const TOOLBAR_HEIGHT = 60;
export const SIDEBAR_WIDTH = 300;
export const PROPERTIES_PANEL_WIDTH = 280;

// Keyboard shortcuts
export const SHORTCUTS = {
  UNDO: "ctrl+z",
  REDO: "ctrl+y",
  SAVE: "ctrl+s",
  COPY: "ctrl+c",
  PASTE: "ctrl+v",
  DELETE: "delete",
  SELECT_ALL: "ctrl+a",
} as const;
