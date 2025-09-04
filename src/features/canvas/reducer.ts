// ============================================================================
// CANVAS REDUCER
// ============================================================================

import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { ICanvasState, ICanvasElement, ID, Position } from "../../types";
import { DEFAULT_ZOOM } from "../../constants";

const initialState: ICanvasState = {
  currentPageId: null,
  zoom: DEFAULT_ZOOM,
  pan: { x: 0, y: 0 },
  selectedElements: [],
  clipboard: [],
  isDrawing: false,
  isDragging: false,
  showGrid: false,
  snapToGrid: false,
  gridSize: 20,
  editingElementId: null,
};

const canvasSlice = createSlice({
  name: "canvas",
  initialState,
  reducers: {
    // Page management
    setCurrentPage: (state, action: PayloadAction<ID | null>) => {
      state.currentPageId = action.payload;
    },

    // Viewport controls
    setZoom: (state, action: PayloadAction<number>) => {
      state.zoom = Math.max(0.1, Math.min(10, action.payload));
    },
    setPan: (state, action: PayloadAction<Position>) => {
      state.pan = action.payload;
    },
    resetViewport: (state) => {
      state.zoom = DEFAULT_ZOOM;
      state.pan = { x: 0, y: 0 };
    },

    // Element selection
    setSelectedElements: (state, action: PayloadAction<ID[]>) => {
      state.selectedElements = action.payload;
    },
    addToSelection: (state, action: PayloadAction<ID>) => {
      if (!state.selectedElements.includes(action.payload)) {
        state.selectedElements.push(action.payload);
      }
    },
    removeFromSelection: (state, action: PayloadAction<ID>) => {
      state.selectedElements = state.selectedElements.filter(
        (id) => id !== action.payload
      );
    },
    clearSelection: (state) => {
      state.selectedElements = [];
    },

    // Clipboard operations
    setClipboard: (state, action: PayloadAction<ICanvasElement[]>) => {
      state.clipboard = action.payload;
    },

    // Drawing states
    setDrawing: (state, action: PayloadAction<boolean>) => {
      state.isDrawing = action.payload;
    },
    setDragging: (state, action: PayloadAction<boolean>) => {
      state.isDragging = action.payload;
    },

    // Grid settings
    toggleGrid: (state) => {
      state.showGrid = !state.showGrid;
    },
    setGridSize: (state, action: PayloadAction<number>) => {
      state.gridSize = action.payload;
    },
    toggleSnapToGrid: (state) => {
      state.snapToGrid = !state.snapToGrid;
    },

    // Element editing
    setEditingElement: (state, action: PayloadAction<ID | null>) => {
      state.editingElementId = action.payload;
    },
    clearEditing: (state) => {
      state.editingElementId = null;
    },
  },
});

export const {
  setCurrentPage,
  setZoom,
  setPan,
  resetViewport,
  setSelectedElements,
  addToSelection,
  removeFromSelection,
  clearSelection,
  setClipboard,
  setDrawing,
  setDragging,
  toggleGrid,
  setGridSize,
  toggleSnapToGrid,
  setEditingElement,
  clearEditing,
} = canvasSlice.actions;

export default canvasSlice.reducer;
