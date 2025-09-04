// ============================================================================
// CIRCLE TOOL
// ============================================================================

import { ShapeTool } from "./ShapeTool";
import type { IShapeElement, ICanvasElement, ID } from "../types";
import type { IShapeTool } from "../types";

export class CircleTool extends ShapeTool {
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
    super({ ...shapeConfig, shapeType: "circle" }, callbacks);
  }

  protected createShapeElement(
    position: { x: number; y: number },
    size: { width: number; height: number }
  ): IShapeElement {
    // For circles, we'll use the larger dimension to create a perfect circle
    const diameter = Math.max(size.width, size.height);

    return {
      ...this.createBaseShapeElement(position, {
        width: diameter,
        height: diameter,
      }),
      shapeType: "circle",
    };
  }

  onPointerMove(event: any): void {
    if (!this.isActive() || !this.isDrawing() || !this.startPosition) return;

    // Calculate diameter based on the larger dimension for perfect circle
    const width = Math.abs(event.position.x - this.startPosition.x);
    const height = Math.abs(event.position.y - this.startPosition.y);
    const diameter = Math.max(width, height);

    // Calculate position (top-left corner of bounding box)
    const x =
      event.position.x < this.startPosition.x
        ? this.startPosition.x - diameter
        : this.startPosition.x;
    const y =
      event.position.y < this.startPosition.y
        ? this.startPosition.y - diameter
        : this.startPosition.y;

    // Update current element
    this.updateCurrentElement({
      position: { x, y },
      size: { width: diameter, height: diameter },
      updatedAt: Date.now(),
    });
  }
}
