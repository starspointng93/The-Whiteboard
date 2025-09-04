// ============================================================================
// TRIANGLE TOOL
// ============================================================================

import { ShapeTool } from "./ShapeTool";
import type { IShapeElement, ICanvasElement, ID } from "../types";
import type { IShapeTool } from "../types";

export class TriangleTool extends ShapeTool {
  constructor(
    shapeConfig: IShapeTool,
    callbacks?: {
      onElementCreate?: (element: ICanvasElement) => void;
      onElementUpdate?: (
        elementId: ID,
        updates: Partial<ICanvasElement>
      ) => void;
      onElementComplete?: (element: ICanvasElement) => void;
    }
  ) {
    super({ ...shapeConfig, shapeType: "triangle" }, callbacks);
  }

  protected createShapeElement(
    position: { x: number; y: number },
    size: { width: number; height: number }
  ): IShapeElement {
    return {
      ...this.createBaseShapeElement(position, size),
      shapeType: "triangle",
    };
  }
}
