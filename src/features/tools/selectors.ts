// ============================================================================
// TOOLS SELECTORS
// ============================================================================

import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import type { ToolType } from "../../types";

// Basic selectors
export const selectToolsState = (state: RootState) => state.tools;
export const selectCurrentTool = (state: RootState) => state.tools.currentTool;
export const selectPreviousTool = (state: RootState) =>
  state.tools.previousTool;
export const selectIsToolActive = (state: RootState) =>
  state.tools.isToolActive;

// Tool-specific selectors
export const selectBrushTool = (state: RootState) => state.tools.brush;
export const selectShapeTool = (state: RootState) => state.tools.shape;
export const selectTextTool = (state: RootState) => state.tools.text;
export const selectEraserTool = (state: RootState) => state.tools.eraser;

// Computed selectors
export const selectCurrentToolConfig = createSelector(
  [selectToolsState, selectCurrentTool],
  (toolsState, currentTool) => {
    switch (currentTool) {
      case "brush":
        return toolsState.brush;
      case "shape":
        return toolsState.shape;
      case "text":
        return toolsState.text;
      case "eraser":
        return toolsState.eraser;
      default:
        return null;
    }
  }
);

export const selectCanSwitchToPrevious = createSelector(
  [selectPreviousTool],
  (previousTool) => previousTool !== null
);

export const selectIsDrawingTool = createSelector(
  [selectCurrentTool],
  (currentTool) => {
    return ["brush", "shape", "text"].includes(currentTool);
  }
);

export const selectIsErasingTool = createSelector(
  [selectCurrentTool],
  (currentTool) => currentTool === "eraser"
);

export const selectIsSelectTool = createSelector(
  [selectCurrentTool],
  (currentTool) => currentTool === "select"
);

export const selectToolCursor = createSelector(
  [selectCurrentTool, selectIsToolActive],
  (currentTool, isActive) => {
    if (isActive) {
      switch (currentTool) {
        case "brush":
          return "crosshair";
        case "shape":
          return "crosshair";
        case "text":
          return "text";
        case "eraser":
          return "grab";
        case "select":
          return "default";
        default:
          return "default";
      }
    }
    return "default";
  }
);
