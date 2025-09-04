// ============================================================================
// BRUSH DRAWING TOOL
// ============================================================================

import { BaseTool } from "./BaseTool";
import type {
  ICanvasEvent,
  IBrushElement,
  Position,
  ID,
  ICanvasElement,
} from "../types";

export interface IBrushToolOptions {
  color: string;
  strokeWidth: number;
  lineCap: "round" | "square" | "butt";
  lineJoin: "round" | "bevel" | "miter";
  opacity: number;
}

export class BrushTool extends BaseTool {
  private currentStroke: Position[] = [];
  private isDrawingStroke = false;

  constructor(
    options: Partial<IBrushToolOptions> = {},
    callbacks?: {
      onElementCreate?: (element: ICanvasElement) => void;
      onElementUpdate?: (
        elementId: ID,
        updates: Partial<ICanvasElement>
      ) => void;
      onElementComplete?: (element: ICanvasElement) => void;
    }
  ) {
    const defaultOptions: IBrushToolOptions = {
      color: "#000000",
      strokeWidth: 2,
      lineCap: "round",
      lineJoin: "round",
      opacity: 1,
    };

    super("brush", { ...defaultOptions, ...options }, callbacks);
  }

  onPointerDown(event: ICanvasEvent): void {
    if (!this.isActive()) return;

    // Start new stroke
    this.currentStroke = [event.position];
    this.isDrawingStroke = true;
    this.startDrawing();

    // Create initial brush element
    const brushElement: IBrushElement = {
      ...this.createBaseElement(event.position),
      type: "brush",
      points: [...this.currentStroke],
      color: this.state.options.color as string,
      strokeWidth: this.state.options.strokeWidth as number,
      lineCap: (this.state.options as IBrushToolOptions).lineCap,
      lineJoin: (this.state.options as IBrushToolOptions).lineJoin,
    } as IBrushElement;

    this.createElement(brushElement);
  }

  onPointerMove(event: ICanvasEvent): void {
    if (!this.isActive() || !this.isDrawingStroke || !this.isDrawing()) return;

    // Add point to current stroke
    this.currentStroke.push(event.position);

    // Update current element with new points
    if (this.state.currentElement) {
      this.updateCurrentElement({
        points: [...this.currentStroke],
      } as Partial<IBrushElement>);
    }
  }

  onPointerUp(event: ICanvasEvent): void {
    if (!this.isActive() || !this.isDrawingStroke) return;

    // Add final point if different from last point
    const lastPoint = this.currentStroke[this.currentStroke.length - 1];
    if (
      !lastPoint ||
      lastPoint.x !== event.position.x ||
      lastPoint.y !== event.position.y
    ) {
      this.currentStroke.push(event.position);
    }

    // Finalize the stroke
    if (this.state.currentElement) {
      this.updateCurrentElement({
        points: [...this.currentStroke],
      } as Partial<IBrushElement>);
    }

    // Clean up
    this.isDrawingStroke = false;
    this.currentStroke = [];
    this.stopDrawing();
  }

  // Keyboard shortcuts
  onKeyDown(event: KeyboardEvent): void {
    if (!this.isActive()) return;

    // Brush-specific keyboard shortcuts
    switch (event.key) {
      case "[":
        // Decrease brush size
        event.preventDefault();
        this.decreaseBrushSize();
        break;
      case "]":
        // Increase brush size
        event.preventDefault();
        this.increaseBrushSize();
        break;
    }
  }

  // Brush-specific methods
  private decreaseBrushSize(): void {
    const currentSize = this.state.options.strokeWidth as number;
    const newSize = Math.max(1, currentSize - 1);
    this.updateOptions({ strokeWidth: newSize });
  }

  private increaseBrushSize(): void {
    const currentSize = this.state.options.strokeWidth as number;
    const newSize = Math.min(50, currentSize + 1);
    this.updateOptions({ strokeWidth: newSize });
  }

  // Override cursor for brush tool
  protected getDefaultCursor(): string {
    return "crosshair";
  }

  // Brush tool specific options update
  updateBrushOptions(options: Partial<IBrushToolOptions>): void {
    this.updateOptions(options);
  }

  getBrushOptions(): IBrushToolOptions {
    return this.state.options as IBrushToolOptions;
  }

  // Smooth line calculation (for future enhancement)
  private smoothPoints(points: Position[]): Position[] {
    if (points.length < 3) return points;

    const smoothed: Position[] = [points[0]];

    for (let i = 1; i < points.length - 1; i++) {
      const prev = points[i - 1];
      const current = points[i];
      const next = points[i + 1];

      // Simple smoothing using average
      const smoothedPoint: Position = {
        x: (prev.x + current.x + next.x) / 3,
        y: (prev.y + current.y + next.y) / 3,
      };

      smoothed.push(smoothedPoint);
    }

    smoothed.push(points[points.length - 1]);
    return smoothed;
  }

  // Get current stroke for preview
  getCurrentStroke(): Position[] {
    return [...this.currentStroke];
  }

  // Check if currently drawing a stroke
  isDrawingCurrentStroke(): boolean {
    return this.isDrawingStroke;
  }
}
