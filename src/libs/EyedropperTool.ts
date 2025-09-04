// ============================================================================
// EYEDROPPER TOOL
// ============================================================================

import { BaseTool } from "./BaseTool";
import type { ICanvasEvent, ICanvasElement, ID } from "../types";

export interface IEyedropperToolOptions {
  onColorSampled?: (color: string) => void;
}

export class EyedropperTool extends BaseTool {
  private onColorSampled?: (color: string) => void;

  constructor(
    options: Partial<IEyedropperToolOptions> = {},
    callbacks?: {
      onElementCreate?: (element: ICanvasElement) => void;
      onElementUpdate?: (
        elementId: ID,
        updates: Partial<ICanvasElement>
      ) => void;
      onElementComplete?: (element: ICanvasElement) => void;
    }
  ) {
    const defaultOptions = {
      color: "#000000",
      strokeWidth: 1,
      opacity: 1,
    };

    super("select", { ...defaultOptions, ...options }, callbacks);
    this.onColorSampled = options.onColorSampled;
  }

  onPointerDown(event: ICanvasEvent): void {
    if (!this.isActive()) return;

    // Sample color from the clicked position
    this.sampleColorAt(event.position);
  }

  onPointerMove(_event: ICanvasEvent): void {
    // Eyedropper doesn't need move events
  }

  onPointerUp(_event: ICanvasEvent): void {
    // Eyedropper doesn't need up events
  }

  // Sample color from canvas elements at the given position
  private sampleColorAt(position: { x: number; y: number }): void {
    // TODO: Implement actual color sampling from canvas
    // For now, we'll use a placeholder implementation

    // In a real implementation, this would:
    // 1. Get the canvas context
    // 2. Use getImageData() to sample the pixel at the position
    // 3. Extract RGB values and convert to hex

    // Placeholder: Sample a random color for demonstration
    const colors = [
      "#FF0000",
      "#00FF00",
      "#0000FF",
      "#FFFF00",
      "#FF00FF",
      "#00FFFF",
    ];
    const sampledColor = colors[Math.floor(Math.random() * colors.length)];

    console.log(
      `Eyedropper: Sampled color ${sampledColor} at position (${position.x}, ${position.y})`
    );

    if (this.onColorSampled) {
      this.onColorSampled(sampledColor);
    }
  }

  // Override cursor for eyedropper tool
  protected getDefaultCursor(): string {
    return "crosshair";
  }

  // Update color sampled callback
  updateColorSampledCallback(callback: (color: string) => void): void {
    this.onColorSampled = callback;
  }
}
