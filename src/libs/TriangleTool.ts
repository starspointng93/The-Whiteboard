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

  onPointerMove(event: any): void {
    if (!this.isActive() || !this.isDrawing() || !this.startPosition) return;

    // Calculate size based on current position
    const width = Math.abs(event.position.x - this.startPosition.x);
    const height = Math.abs(event.position.y - this.startPosition.y);

    // Calculate position (top-left corner)
    const x = Math.min(this.startPosition.x, event.position.x);
    const y = Math.min(this.startPosition.y, event.position.y);

    // Update current element
    this.updateCurrentElement({
      position: { x, y },
      size: { width, height },
      updatedAt: Date.now(),
    });
  }
}
