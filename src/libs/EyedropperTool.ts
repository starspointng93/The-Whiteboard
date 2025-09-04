// ============================================================================
// EYEDROPPER TOOL
// ============================================================================

import { BaseTool } from "./BaseTool";
import type { ICanvasEvent, ICanvasElement, ID } from "../types";

export interface IEyedropperToolOptions {
  onColorSampled?: (color: string) => void;
  layerRef?: any; // Konva Layer reference
}

export class EyedropperTool extends BaseTool {
  private onColorSampled?: (color: string) => void;
  private layerRef?: any;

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
    this.layerRef = options.layerRef;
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
    // Try to use Konva Layer reference first
    if (this.layerRef?.current) {
      try {
        const layer = this.layerRef.current;
        console.log("Eyedropper: Using Konva Layer", { layer });

        // Get the stage to calculate proper coordinates
        debugger;
        const stage = layer.getStage();
        const container = stage.container();
        const rect = container.getBoundingClientRect();

        // Convert screen coordinates to stage coordinates
        const stageX = (position.x - rect.left - stage.x()) / stage.scaleX();
        const stageY = (position.y - rect.top - stage.y()) / stage.scaleY();

        const x = Math.floor(stageX);
        const y = Math.floor(stageY);

        console.log(
          `Eyedropper: Coordinates - Screen: (${position.x}, ${position.y}), Stage: (${x}, ${y})`
        );

        // Create a temporary canvas to capture the layer's rendered content
        const tempCanvas = layer.toCanvas();

        if (tempCanvas) {
          const ctx = tempCanvas.getContext("2d");
          if (ctx) {
            console.log(
              `Eyedropper: Using layer.toCanvas() - Canvas size: ${tempCanvas.width}x${tempCanvas.height}`
            );

            // Make sure coordinates are within canvas bounds
            if (
              x >= 0 &&
              y >= 0 &&
              x < tempCanvas.width &&
              y < tempCanvas.height
            ) {
              const imageData = ctx.getImageData(x, y, 1, 1);
              const [r, g, b, a] = imageData.data;
              console.log(`Eyedropper: Pixel data at (${x}, ${y}):`, {
                r,
                g,
                b,
                a,
              });

              // If pixel is transparent, sample the background color
              if (a === 0) {
                console.log(
                  "Eyedropper: Transparent pixel, using white fallback"
                );
                if (this.onColorSampled) {
                  this.onColorSampled("#ffffff");
                }
                return;
              }

              // Convert RGB to hex
              const sampledColor = `#${r.toString(16).padStart(2, "0")}${g
                .toString(16)
                .padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;

              console.log(
                `Eyedropper: Sampled color ${sampledColor} from rendered layer`
              );

              if (this.onColorSampled) {
                this.onColorSampled(sampledColor);
              }
              return;
            } else {
              console.warn(
                `Eyedropper: Coordinates (${x}, ${y}) are outside canvas bounds (${tempCanvas.width}x${tempCanvas.height})`
              );
            }
          }
        }
      } catch (error) {
        console.warn("Failed to sample color from Konva layer:", error);
      }
    }

    // Fallback: Try to get canvas element directly
    const canvasElement = document.querySelector("canvas") as HTMLCanvasElement;
    if (canvasElement) {
      try {
        const rect = canvasElement.getBoundingClientRect();
        const x = Math.floor(position.x - rect.left);
        const y = Math.floor(position.y - rect.top);

        const ctx = canvasElement.getContext("2d");
        if (ctx) {
          const imageData = ctx.getImageData(x, y, 1, 1);
          const [r, g, b, a] = imageData.data;

          if (a === 0) {
            if (this.onColorSampled) {
              this.onColorSampled("#ffffff");
            }
            return;
          }

          const sampledColor = `#${r.toString(16).padStart(2, "0")}${g
            .toString(16)
            .padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;

          console.log(
            `Eyedropper: Fallback sampled color ${sampledColor} at position (${x}, ${y})`
          );

          if (this.onColorSampled) {
            this.onColorSampled(sampledColor);
          }
          return;
        }
      } catch (error) {
        console.warn("Failed to sample color from fallback canvas:", error);
      }
    }

    // Fallback: If canvas sampling fails, sample from DOM elements
    const elementAtPoint = document.elementFromPoint(position.x, position.y);
    if (elementAtPoint) {
      const computedStyle = window.getComputedStyle(elementAtPoint);
      const backgroundColor = computedStyle.backgroundColor;
      const color = computedStyle.color;

      // Try to extract a meaningful color
      let sampledColor = "#ffffff"; // Default to white

      if (
        backgroundColor &&
        backgroundColor !== "rgba(0, 0, 0, 0)" &&
        backgroundColor !== "transparent"
      ) {
        sampledColor = this.rgbToHex(backgroundColor);
      } else if (
        color &&
        color !== "rgba(0, 0, 0, 0)" &&
        color !== "transparent"
      ) {
        sampledColor = this.rgbToHex(color);
      }

      console.log(
        `Eyedropper: Sampled DOM color ${sampledColor} at position (${position.x}, ${position.y})`
      );

      if (this.onColorSampled) {
        this.onColorSampled(sampledColor);
      }
    } else {
      // Ultimate fallback
      console.log("Eyedropper: No element found, using white as fallback");
      if (this.onColorSampled) {
        this.onColorSampled("#ffffff");
      }
    }
  }

  // Helper function to convert RGB/RGBA strings to hex
  private rgbToHex(rgb: string): string {
    const result = rgb.match(/\d+/g);
    if (result && result.length >= 3) {
      const r = parseInt(result[0]);
      const g = parseInt(result[1]);
      const b = parseInt(result[2]);
      return `#${r.toString(16).padStart(2, "0")}${g
        .toString(16)
        .padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
    }
    return "#000000";
  }

  // Override cursor for eyedropper tool
  protected getDefaultCursor(): string {
    return "crosshair";
  }

  // Update color sampled callback
  updateColorSampledCallback(callback: (color: string) => void): void {
    this.onColorSampled = callback;
  }

  updateLayerRef(layerRef: any): void {
    this.layerRef = layerRef;
  }
}
