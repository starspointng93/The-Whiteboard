// ============================================================================
// ERASER TOOL
// ============================================================================

import { BaseTool } from "./BaseTool";
import type {
  ICanvasEvent,
  ICanvasElement,
  IEraserTool,
  ID,
  Position,
} from "../types";

export interface IEraserToolOptions extends IEraserTool {
  // Inherits all properties from IEraserTool
}

export class EraserTool extends BaseTool {
  private eraserConfig: IEraserTool;
  private eraserPath: Position[] = [];

  constructor(
    options: Partial<IEraserToolOptions> = {},
    callbacks?: {
      onElementCreate?: (element: ICanvasElement) => void;
      onElementUpdate?: (
        elementId: ID,
        updates: Partial<ICanvasElement>
      ) => void;
      onElementComplete?: (element: ICanvasElement) => void;
      onElementErase?: (elementId: ID) => void;
    }
  ) {
    const defaultOptions = {
      size: 20,
      opacity: 1,
    };

    super("eraser", { ...defaultOptions, ...options }, callbacks);

    // Set eraser configuration
    this.eraserConfig = {
      size: options.size || 20,
    };
  }

  onPointerDown(event: ICanvasEvent): void {
    if (!this.isActive()) return;

    this.eraserPath = [event.position];
    this.startDrawing();

    // Start erasing at the initial position
    this.performErase(event.position);
  }

  onPointerMove(event: ICanvasEvent): void {
    if (!this.isActive() || !this.isDrawing()) return;

    this.eraserPath.push(event.position);

    // Continue erasing along the path
    this.performErase(event.position);
  }

  onPointerUp(_event: ICanvasEvent): void {
    if (!this.isActive() || !this.isDrawing()) return;

    this.stopDrawing();
    this.eraserPath = [];
  }

  // Perform erasing at a specific position
  private performErase(position: Position): void {
    // Emit a custom erase event that the canvas can handle
    // The canvas will implement the actual erasing logic
    // by checking which elements intersect with the eraser position and size
    this.emitEraseEvent(position);
  }

  // Emit erase event for the canvas to handle
  private emitEraseEvent(position: Position): void {
    // Create a custom event that includes eraser position and size
    const eraseEvent = {
      position,
      size: this.eraserConfig.size,
      timestamp: Date.now(),
    };

    // The canvas component will listen for these events and handle the actual erasing
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("canvas-erase", { detail: eraseEvent })
      );
    }
  }

  // Update eraser configuration
  updateEraserConfig(config: Partial<IEraserTool>): void {
    this.eraserConfig = { ...this.eraserConfig, ...config };
  }

  // Get current eraser configuration
  getEraserConfig(): IEraserTool {
    return { ...this.eraserConfig };
  }

  // Override cursor for eraser tool
  protected getDefaultCursor(): string {
    return "crosshair";
  }

  // Get eraser size for visual feedback
  getEraserSize(): number {
    return this.eraserConfig.size;
  }
}

export default EraserTool;
