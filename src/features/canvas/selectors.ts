// ============================================================================
// CANVAS SELECTORS
// ============================================================================

import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";

// Basic selectors
export const selectCanvasState = (state: RootState) => state.canvas;
export const selectZoom = (state: RootState) => state.canvas.zoom;
export const selectPan = (state: RootState) => state.canvas.pan;
export const selectSelectedElements = (state: RootState) =>
  state.canvas.selectedElements;
export const selectIsDrawing = (state: RootState) => state.canvas.isDrawing;
export const selectIsDragging = (state: RootState) => state.canvas.isDragging;
export const selectShowGrid = (state: RootState) => state.canvas.showGrid;
export const selectGridSize = (state: RootState) => state.canvas.gridSize;
export const selectSnapToGrid = (state: RootState) => state.canvas.snapToGrid;
export const selectClipboard = (state: RootState) => state.canvas.clipboard;
export const selectEditingElementId = (state: RootState) =>
  state.canvas.editingElementId;

// Computed selectors
export const selectViewport = createSelector(
  [selectZoom, selectPan],
  (zoom, pan) => ({
    zoom,
    pan,
  })
);

export const selectHasSelection = createSelector(
  [selectSelectedElements],
  (selectedElements) => selectedElements.length > 0
);

export const selectCanCopy = createSelector(
  [selectSelectedElements],
  (selectedElements) => selectedElements.length > 0
);

export const selectCanPaste = createSelector(
  [selectClipboard],
  (clipboard) => clipboard.length > 0
);

export const selectIsInteracting = createSelector(
  [selectIsDrawing, selectIsDragging],
  (isDrawing, isDragging) => isDrawing || isDragging
);
