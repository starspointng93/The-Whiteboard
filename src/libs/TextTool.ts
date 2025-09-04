// ============================================================================
// TEXT TOOL
// ============================================================================

import { BaseTool } from "./BaseTool";
import { generateId } from "../utils/canvas";
import type {
  ICanvasEvent,
  ICanvasElement,
  ITextElement,
  ITextTool,
  ID,
} from "../types";

export interface ITextToolOptions extends ITextTool {
  // Inherits all properties from ITextTool
}

export class TextTool extends BaseTool {
  private textConfig: ITextTool;
  private clickPosition: { x: number; y: number } | null = null;

  constructor(
    options: Partial<ITextToolOptions> = {},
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

    super("text", { ...defaultOptions, ...options }, callbacks);

    // Set text configuration
    this.textConfig = {
      fontSize: options.fontSize || 16,
      fontFamily: options.fontFamily || "Arial",
      color: options.color || "#000000",
      fontWeight: options.fontWeight || "normal",
      fontStyle: options.fontStyle || "normal",
      textAlign: options.textAlign || "left",
    };
  }

  onPointerDown(event: ICanvasEvent): void {
    if (!this.isActive()) return;

    // Store click position for text box creation
    this.clickPosition = { x: event.position.x, y: event.position.y };

    // Create text element immediately at click position
    const textElement = this.createTextElement(
      this.clickPosition,
      "Click to edit text" // Default placeholder text
    );

    this.startElement(textElement);
    this.completeElement(); // Text is created immediately, not drawn
  }

  onPointerMove(_event: ICanvasEvent): void {
    // Text tool doesn't need pointer move events
    // Text boxes are created on click, not dragged
  }

  onPointerUp(_event: ICanvasEvent): void {
    // Text tool doesn't need pointer up events
    // Text creation is handled in onPointerDown
  }

  // Create a text element at the specified position
  private createTextElement(
    position: { x: number; y: number },
    text: string = "Text"
  ): ITextElement {
    // Calculate approximate text size based on font size and text length
    const approximateWidth = Math.max(
      100,
      text.length * (this.textConfig.fontSize * 0.6)
    );
    const approximateHeight = this.textConfig.fontSize * 1.2;

    return {
      id: generateId(),
      type: "text",
      position,
      size: {
        width: approximateWidth,
        height: approximateHeight,
      },
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      zIndex: 1,
      text,
      fontSize: this.textConfig.fontSize,
      fontFamily: this.textConfig.fontFamily,
      color: this.textConfig.color,
      fontWeight: this.textConfig.fontWeight,
      fontStyle: this.textConfig.fontStyle,
      textAlign: this.textConfig.textAlign,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
  }

  // Update text configuration
  updateTextConfig(config: Partial<ITextTool>): void {
    this.textConfig = { ...this.textConfig, ...config };
  }

  // Get current text configuration
  getTextConfig(): ITextTool {
    return { ...this.textConfig };
  }

  // Override cursor for text tool
  protected getDefaultCursor(): string {
    return "text";
  }

  // Create text element with specific text content
  createTextElementWithContent(
    position: { x: number; y: number },
    text: string
  ): ITextElement {
    return this.createTextElement(position, text);
  }
}

export default TextTool;
