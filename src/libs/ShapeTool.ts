// ============================================================================
// SHAPE TOOL BASE CLASS
// ============================================================================

import { BaseTool } from "./BaseTool";
import type { ICanvasEvent, ICanvasElement, IShapeElement, ID } from "../types";
import type { IShapeTool } from "../types";
import { generateId } from "../utils/canvas";

export abstract class ShapeTool extends BaseTool {
  protected shapeConfig: IShapeTool;
  protected startPosition: { x: number; y: number } | null = null;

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
    super("shape", shapeConfig, callbacks);
    this.shapeConfig = shapeConfig;
  }

  onPointerDown(event: ICanvasEvent): void {
    if (!this.isActive()) return;

    this.startPosition = { x: event.position.x, y: event.position.y };

    // Create initial shape element
    const shapeElement = this.createShapeElement(this.startPosition, {
      width: 0,
      height: 0,
    });

    this.startElement(shapeElement);
  }

  onPointerMove(event: ICanvasEvent): void {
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

  onPointerUp(_event: ICanvasEvent): void {
    if (!this.isActive() || !this.isDrawing()) return;

    if (this.state.currentElement) {
      // Complete the shape if it has meaningful size
      const element = this.state.currentElement as IShapeElement;
      if (element.size.width > 2 && element.size.height > 2) {
        this.completeElement();
      } else {
        // Cancel if too small
        this.cancelElement();
      }
    }

    this.startPosition = null;
  }

  // Abstract method to be implemented by specific shape tools
  protected abstract createShapeElement(
    position: { x: number; y: number },
    size: { width: number; height: number }
  ): IShapeElement;

  // Helper method to create base shape element
  protected createBaseShapeElement(
    position: { x: number; y: number },
    size: { width: number; height: number }
  ): IShapeElement {
    return {
      id: generateId(),
      type: "shape",
      shapeType: this.shapeConfig.shapeType,
      position,
      size,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      zIndex: 1,
      fill: this.shapeConfig.fill,
      stroke: this.shapeConfig.stroke,
      strokeWidth: this.shapeConfig.strokeWidth,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
  }

  // Update shape configuration
  updateShapeConfig(config: Partial<IShapeTool>): void {
    this.shapeConfig = { ...this.shapeConfig, ...config };
  }

  // Get current cursor for shape drawing
  protected getDefaultCursor(): string {
    return "crosshair";
  }
}
