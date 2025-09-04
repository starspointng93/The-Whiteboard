// ============================================================================
// TOOLS REDUCER
// ============================================================================

import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type {
  IToolState,
  ToolType,
  IBrushTool,
  IShapeTool,
  ITextTool,
  IEraserTool,
} from "../../types";
import {
  DEFAULT_BRUSH_TOOL,
  DEFAULT_SHAPE_TOOL,
  DEFAULT_TEXT_TOOL,
  DEFAULT_ERASER_TOOL,
} from "../../constants";

const initialState: IToolState = {
  currentTool: "brush",
  previousTool: null,
  isToolActive: false,
  brush: DEFAULT_BRUSH_TOOL,
  shape: DEFAULT_SHAPE_TOOL,
  text: DEFAULT_TEXT_TOOL,
  eraser: DEFAULT_ERASER_TOOL,
};

const toolsSlice = createSlice({
  name: "tools",
  initialState,
  reducers: {
    // Tool selection
    setCurrentTool: (state, action: PayloadAction<ToolType>) => {
      state.previousTool = state.currentTool;
      state.currentTool = action.payload;
    },

    // Tool activation
    activateTool: (state) => {
      state.isToolActive = true;
    },

    deactivateTool: (state) => {
      state.isToolActive = false;
    },

    // Switch to previous tool
    switchToPreviousTool: (state) => {
      if (state.previousTool) {
        const temp = state.currentTool;
        state.currentTool = state.previousTool;
        state.previousTool = temp;
      }
    },

    // Quick tool switching (temporary tool switch)
    setTemporaryTool: (state, action: PayloadAction<ToolType>) => {
      if (state.currentTool !== action.payload) {
        state.previousTool = state.currentTool;
        state.currentTool = action.payload;
      }
    },

    // Brush tool settings
    setBrushTool: (state, action: PayloadAction<Partial<IBrushTool>>) => {
      state.brush = { ...state.brush, ...action.payload };
    },
    setBrushColor: (state, action: PayloadAction<string>) => {
      state.brush.color = action.payload;
    },
    setBrushStrokeWidth: (state, action: PayloadAction<number>) => {
      state.brush.strokeWidth = Math.max(1, action.payload);
    },

    // Shape tool settings
    setShapeTool: (state, action: PayloadAction<Partial<IShapeTool>>) => {
      state.shape = { ...state.shape, ...action.payload };
    },
    setShapeType: (state, action: PayloadAction<IShapeTool["shapeType"]>) => {
      state.shape.shapeType = action.payload;
    },
    setShapeFill: (state, action: PayloadAction<string>) => {
      state.shape.fill = action.payload;
    },
    setShapeStroke: (state, action: PayloadAction<string>) => {
      state.shape.stroke = action.payload;
    },

    // Text tool settings
    setTextTool: (state, action: PayloadAction<Partial<ITextTool>>) => {
      state.text = { ...state.text, ...action.payload };
    },
    setTextFontSize: (state, action: PayloadAction<number>) => {
      state.text.fontSize = Math.max(8, action.payload);
    },
    setTextColor: (state, action: PayloadAction<string>) => {
      state.text.color = action.payload;
    },
    setTextFontFamily: (state, action: PayloadAction<string>) => {
      state.text.fontFamily = action.payload;
    },
    setTextFontWeight: (
      state,
      action: PayloadAction<ITextTool["fontWeight"]>
    ) => {
      state.text.fontWeight = action.payload;
    },
    setTextFontStyle: (
      state,
      action: PayloadAction<ITextTool["fontStyle"]>
    ) => {
      state.text.fontStyle = action.payload;
    },
    setTextAlign: (state, action: PayloadAction<ITextTool["textAlign"]>) => {
      state.text.textAlign = action.payload;
    },

    // Eraser tool settings
    setEraserTool: (state, action: PayloadAction<Partial<IEraserTool>>) => {
      state.eraser = { ...state.eraser, ...action.payload };
    },
    setEraserSize: (state, action: PayloadAction<number>) => {
      state.eraser.size = Math.max(1, action.payload);
    },

    // Reset to defaults
    resetAllTools: () => initialState,
  },
});

export const {
  setCurrentTool,
  activateTool,
  deactivateTool,
  switchToPreviousTool,
  setTemporaryTool,
  setBrushTool,
  setBrushColor,
  setBrushStrokeWidth,
  setShapeTool,
  setShapeType,
  setShapeFill,
  setShapeStroke,
  setTextTool,
  setTextFontSize,
  setTextColor,
  setTextFontFamily,
  setTextFontWeight,
  setTextFontStyle,
  setTextAlign,
  setEraserTool,
  setEraserSize,
  resetAllTools,
} = toolsSlice.actions;

export default toolsSlice.reducer;
