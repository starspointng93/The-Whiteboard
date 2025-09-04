// ============================================================================
// TOOL MANAGER
// ============================================================================

import type { BaseTool } from "./BaseTool";
import type { ToolType, ICanvasEvent, ICanvasElement, ID } from "../types";

export interface IToolManagerCallbacks {
  onElementCreate: (element: ICanvasElement) => void;
  onElementUpdate: (elementId: ID, updates: Partial<ICanvasElement>) => void;
  onElementComplete: (element: ICanvasElement) => void;
  onToolChange: (toolType: ToolType) => void;
}

export class ToolManager {
  private tools: Map<ToolType, BaseTool> = new Map();
  private currentTool: BaseTool | null = null;
  private callbacks: IToolManagerCallbacks;

  constructor(callbacks: IToolManagerCallbacks) {
    this.callbacks = callbacks;
  }

  // Tool registration
  registerTool(toolType: ToolType, tool: BaseTool): void {
    this.tools.set(toolType, tool);
  }

  unregisterTool(toolType: ToolType): void {
    const tool = this.tools.get(toolType);
    if (tool && tool === this.currentTool) {
      this.deactivateCurrentTool();
    }
    this.tools.delete(toolType);
  }

  // Tool activation
  activateTool(toolType: ToolType): boolean {
    debugger;
    const tool = this.tools.get(toolType);
    if (!tool) {
      console.warn(`Tool ${toolType} not found`);
      return false;
    }

    // Deactivate current tool
    this.deactivateCurrentTool();

    // Activate new tool
    this.currentTool = tool;
    this.currentTool.activate();
    this.callbacks.onToolChange(toolType);

    return true;
  }

  deactivateCurrentTool(): void {
    if (this.currentTool) {
      this.currentTool.deactivate();
      this.currentTool = null;
    }
  }

  // Get current tool info
  getCurrentTool(): BaseTool | null {
    return this.currentTool;
  }

  getCurrentToolType(): ToolType | null {
    if (!this.currentTool) return null;
    return this.currentTool.getToolType();
  }

  isToolActive(): boolean {
    return this.currentTool !== null && this.currentTool.isActive();
  }

  // Event delegation
  handlePointerDown(event: ICanvasEvent): void {
    if (this.currentTool && this.currentTool.isActive()) {
      this.currentTool.onPointerDown(event);
    }
  }

  handlePointerMove(event: ICanvasEvent): void {
    if (this.currentTool && this.currentTool.isActive()) {
      this.currentTool.onPointerMove(event);
    }
  }

  handlePointerUp(event: ICanvasEvent): void {
    if (this.currentTool && this.currentTool.isActive()) {
      this.currentTool.onPointerUp(event);
    }
  }

  handleKeyDown(event: KeyboardEvent): void {
    if (
      this.currentTool &&
      this.currentTool.isActive() &&
      this.currentTool.onKeyDown
    ) {
      this.currentTool.onKeyDown(event);
    }
  }

  handleKeyUp(event: KeyboardEvent): void {
    if (
      this.currentTool &&
      this.currentTool.isActive() &&
      this.currentTool.onKeyUp
    ) {
      this.currentTool.onKeyUp(event);
    }
  }

  // Cursor management
  getCurrentCursor(): string {
    if (this.currentTool && this.currentTool.isActive()) {
      return this.currentTool.getCursor();
    }
    return "default";
  }

  // Tool options management
  updateCurrentToolOptions(options: Record<string, any>): void {
    if (this.currentTool && this.currentTool.isActive()) {
      this.currentTool.updateOptions(options);
    }
  }

  getCurrentToolOptions(): Record<string, any> | null {
    if (this.currentTool && this.currentTool.isActive()) {
      return this.currentTool.getOptions();
    }
    return null;
  }

  // Utility methods
  getAllRegisteredTools(): ToolType[] {
    return Array.from(this.tools.keys());
  }

  getToolByType(toolType: ToolType): BaseTool | undefined {
    return this.tools.get(toolType);
  }

  hasActiveTool(): boolean {
    return this.currentTool !== null;
  }

  // Cleanup
  destroy(): void {
    this.deactivateCurrentTool();
    this.tools.clear();
  }
}
