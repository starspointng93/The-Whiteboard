// ============================================================================
// APPLICATION CONSTANTS
// ============================================================================

// Re-export from types for convenience
export * from "../types/constants";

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
