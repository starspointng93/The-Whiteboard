// ============================================================================
// CANVAS ELEMENT TYPES
// ============================================================================

import { ID, Timestamp, Position, Size, Color } from "./common";

export type ElementType = "brush" | "shape" | "text" | "image";
export type ShapeType = "rectangle" | "circle" | "triangle" | "arrow" | "line";

export interface IBaseElement {
  id: ID;
  type: ElementType;
  position: Position;
  rotation: number;
  opacity: number;
  visible: boolean;
  locked: boolean;
  zIndex: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface IBrushElement extends IBaseElement {
  type: "brush";
  points: Position[];
  color: Color;
  strokeWidth: number;
  lineCap: "round" | "square" | "butt";
  lineJoin: "round" | "bevel" | "miter";
  scale: {
    x: number;
    y: number;
  };
}

export interface IShapeElement extends IBaseElement {
  type: "shape";
  shapeType: ShapeType;
  size: Size;
  fill: Color;
  stroke: Color;
  strokeWidth: number;
  text?: string;
  textColor?: Color;
  textSize?: number;
}

export interface ITextElement extends IBaseElement {
  type: "text";
  text: string;
  fontSize: number;
  fontFamily: string;
  color: Color;
  fontWeight: "normal" | "bold";
  fontStyle: "normal" | "italic";
  textAlign: "left" | "center" | "right";
  size: Size;
}

export interface IImageElement extends IBaseElement {
  type: "image";
  src: string; // base64 or url
  size: Size;
  originalSize: Size;
}

export type ICanvasElement =
  | IBrushElement
  | IShapeElement
  | ITextElement
  | IImageElement;

// ============================================================================
// CANVAS STATE TYPES
// ============================================================================

export interface ICanvasState {
  currentPageId: ID | null;
  zoom: number;
  pan: Position;
  selectedElements: ID[];
  clipboard: ICanvasElement[];
  isDrawing: boolean;
  isDragging: boolean;
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
  editingElementId: ID | null;
}

export interface IViewport {
  zoom: number;
  pan: Position;
  size: Size;
}
