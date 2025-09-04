// ============================================================================
// DRAWING TOOL TYPES
// ============================================================================

import { Color } from "./common";
import { ShapeType } from "./canvas";

export type ToolType =
  | "select"
  | "brush"
  | "shape"
  | "rectangle"
  | "circle"
  | "triangle"
  | "arrow"
  | "line"
  | "text"
  | "eraser"
  | "eyedropper"
  | "image";

export interface IToolState {
  currentTool: ToolType;
  previousTool: ToolType | null;
  isToolActive: boolean;
  brush: IBrushTool;
  shape: IShapeTool;
  text: ITextTool;
  eraser: IEraserTool;
}

export interface IBrushTool {
  color: Color;
  strokeWidth: number;
  lineCap: "round" | "square" | "butt";
  lineJoin: "round" | "bevel" | "miter";
}

export interface IShapeTool {
  shapeType: ShapeType;
  fill: Color;
  stroke: Color;
  strokeWidth: number;
}

export interface ITextTool {
  fontSize: number;
  fontFamily: string;
  color: Color;
  fontWeight: "normal" | "bold";
  fontStyle: "normal" | "italic";
  textAlign: "left" | "center" | "right";
}

export interface IEraserTool {
  size: number;
}
