// ============================================================================
// BASE DRAWING TOOL ABSTRACT CLASS
// ============================================================================

import type {
  ICanvasEvent,
  ICanvasElement,
  Position,
  ID,
  ToolType,
} from "../types";

export interface IToolOptions {
  color: string;
  strokeWidth: number;
  opacity: number;
  [key: string]: any;
}

export interface IToolState {
  isActive: boolean;
  isDrawing: boolean;
  currentElement: ICanvasElement | null;
  options: IToolOptions;
}

export abstract class BaseTool {
  protected toolType: ToolType;
  protected state: IToolState;
  protected onElementCreate?: (element: ICanvasElement) => void;
  protected onElementUpdate?: (
    elementId: ID,
    updates: Partial<ICanvasElement>
  ) => void;
  protected onElementComplete?: (element: ICanvasElement) => void;

  constructor(
    toolType: ToolType,
    options: Partial<IToolOptions> = {},
    callbacks?: {
      onElementCreate?: (element: ICanvasElement) => void;
      onElementUpdate?: (
        elementId: ID,
        updates: Partial<ICanvasElement>
      ) => void;
      onElementComplete?: (element: ICanvasElement) => void;
    }
  ) {
    this.toolType = toolType;
    this.state = {
      isActive: false,
      isDrawing: false,
      currentElement: null,
      options: {
        color: "#000000",
        strokeWidth: 2,
        opacity: 1,
        ...options,
      },
    };

    this.onElementCreate = callbacks?.onElementCreate;
    this.onElementUpdate = callbacks?.onElementUpdate;
    this.onElementComplete = callbacks?.onElementComplete;
  }

  // Abstract methods that must be implemented by subclasses
  abstract onPointerDown(event: ICanvasEvent): void;
  abstract onPointerMove(event: ICanvasEvent): void;
  abstract onPointerUp(event: ICanvasEvent): void;

  // Optional methods for keyboard events
  onKeyDown?(event: KeyboardEvent): void;
  onKeyUp?(event: KeyboardEvent): void;

  // Tool lifecycle methods
  activate(): void {
    this.state.isActive = true;
    this.onActivate();
  }

  deactivate(): void {
    this.state.isActive = false;
    this.state.isDrawing = false;
    this.state.currentElement = null;
    this.onDeactivate();
  }

  // Optional lifecycle hooks
  protected onActivate(): void {
    // Override in subclasses if needed
  }

  protected onDeactivate(): void {
    // Override in subclasses if needed
  }

  // State management
  isActive(): boolean {
    return this.state.isActive;
  }

  isDrawing(): boolean {
    return this.state.isDrawing;
  }

  getCurrentElement(): ICanvasElement | null {
    return this.state.currentElement;
  }

  getToolType(): ToolType {
    return this.toolType;
  }

  // Options management
  getOptions(): IToolOptions {
    return { ...this.state.options };
  }

  updateOptions(newOptions: Partial<IToolOptions>): void {
    this.state.options = {
      ...this.state.options,
      ...newOptions,
    };
    this.onOptionsUpdate(this.state.options);
  }

  protected onOptionsUpdate(_options: IToolOptions): void {
    // Override in subclasses if needed
  }

  // Utility methods for subclasses
  protected generateElementId(): ID {
    return `${this.toolType}_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;
  }

  protected createBaseElement(position: Position): Partial<ICanvasElement> {
    return {
      id: this.generateElementId(),
      position,
      rotation: 0,
      scale: { x: 1, y: 1 },
      opacity: this.state.options.opacity,
      visible: true,
      locked: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
  }

  protected startDrawing(): void {
    this.state.isDrawing = true;
  }

  protected stopDrawing(): void {
    this.state.isDrawing = false;

    // Complete current element if exists
    if (this.state.currentElement) {
      this.onElementComplete?.(this.state.currentElement);
      this.state.currentElement = null;
    }
  }

  protected updateCurrentElement(updates: Partial<ICanvasElement>): void {
    if (this.state.currentElement) {
      const updatedElement = {
        ...this.state.currentElement,
        ...updates,
        updatedAt: Date.now(),
      } as ICanvasElement;

      this.state.currentElement = updatedElement;
      // Pass the complete updated element, not just the partial updates
      this.onElementUpdate?.(updatedElement.id, updatedElement);
    }
  }

  protected createElement(element: ICanvasElement): void {
    this.state.currentElement = element;
    this.onElementCreate?.(element);
  }

  protected startElement(element: ICanvasElement): void {
    this.state.currentElement = element;
    this.state.isDrawing = true;
    this.onElementCreate?.(element);
  }

  protected completeElement(): void {
    if (this.state.currentElement) {
      this.onElementComplete?.(this.state.currentElement);
      this.state.currentElement = null;
    }
    this.state.isDrawing = false;
  }

  protected cancelElement(): void {
    // Simply clear the current element without calling onElementComplete
    this.state.currentElement = null;
    this.state.isDrawing = false;
  }

  // Cursor management
  getCursor(): string {
    if (this.state.isDrawing) {
      return "crosshair";
    }
    return this.getDefaultCursor();
  }

  protected getDefaultCursor(): string {
    return "crosshair";
  }

  // Distance calculation utility
  protected calculateDistance(point1: Position, point2: Position): number {
    const dx = point2.x - point1.x;
    const dy = point2.y - point1.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // Angle calculation utility
  protected calculateAngle(point1: Position, point2: Position): number {
    return Math.atan2(point2.y - point1.y, point2.x - point1.x);
  }

  // Snap to grid utility
  protected snapToGrid(position: Position, gridSize: number): Position {
    return {
      x: Math.round(position.x / gridSize) * gridSize,
      y: Math.round(position.y / gridSize) * gridSize,
    };
  }
}
