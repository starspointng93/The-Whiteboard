// ============================================================================
// DRAWING TOOL HOOK
// ============================================================================

import { useCallback, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../app/store";
import type { ICanvasEvent, ICanvasElement, ID } from "../types";
import { BrushTool, ToolManager } from "../libs";
import type { IToolManagerCallbacks } from "../libs";
import {
  selectCurrentTool,
  selectBrushTool,
} from "../features/tools/selectors";
import { useCurrentProject } from "./useCurrentProject";
import { updatePage } from "../features/projects/reducer";
import { usePageNavigation } from "./usePageNavigation";

export const useDrawingTool = () => {
  const dispatch = useDispatch();
  const currentTool = useSelector(selectCurrentTool);
  const brushToolConfig = useSelector(selectBrushTool);
  const { currentProject } = useCurrentProject();
  const { currentPage } = usePageNavigation();

  const toolManagerRef = useRef<ToolManager | null>(null);
  const brushToolRef = useRef<BrushTool | null>(null);

  // Tool manager callbacks
  const toolCallbacks: IToolManagerCallbacks = {
    onElementCreate: useCallback(
      (element: ICanvasElement) => {
        if (!currentProject || !currentPage) return;

        // Add element to current page
        const updatedElements = [...currentPage.elements, element];
        dispatch(
          updatePage({
            projectId: currentProject.id,
            pageId: currentPage.id,
            updates: { elements: updatedElements },
          })
        );
      },
      [dispatch, currentProject, currentPage]
    ),

    onElementUpdate: useCallback(
      (elementId: ID, updates: Partial<ICanvasElement>) => {
        if (!currentProject || !currentPage) return;

        // Update element in current page
        const updatedElements = currentPage.elements.map((el) =>
          el.id === elementId ? { ...el, ...updates } : el
        );
        dispatch(
          updatePage({
            projectId: currentProject.id,
            pageId: currentPage.id,
            updates: { elements: updatedElements },
          })
        );
      },
      [dispatch, currentProject, currentPage]
    ),

    onElementComplete: useCallback((element: ICanvasElement) => {
      console.log("Element completed:", element);
      // Additional completion logic can be added here
    }, []),

    onToolChange: useCallback((toolType) => {
      console.log("Tool changed to:", toolType);
    }, []),
  };

  // Initialize tool manager
  useEffect(() => {
    if (!toolManagerRef.current) {
      toolManagerRef.current = new ToolManager(toolCallbacks);

      // Create and register brush tool
      brushToolRef.current = new BrushTool(brushToolConfig, {
        onElementCreate: toolCallbacks.onElementCreate,
        onElementUpdate: toolCallbacks.onElementUpdate,
        onElementComplete: toolCallbacks.onElementComplete,
      });

      toolManagerRef.current.registerTool("brush", brushToolRef.current);
    }
  }, [toolCallbacks, brushToolConfig]);

  // Update brush tool options when Redux state changes
  useEffect(() => {
    if (brushToolRef.current) {
      brushToolRef.current.updateBrushOptions(brushToolConfig);
    }
  }, [brushToolConfig]);

  // Activate tool when current tool changes
  useEffect(() => {
    if (toolManagerRef.current) {
      toolManagerRef.current.activateTool(currentTool);
    }
  }, [currentTool]);

  // Event handlers
  const handlePointerDown = useCallback((event: ICanvasEvent) => {
    toolManagerRef.current?.handlePointerDown(event);
  }, []);

  const handlePointerMove = useCallback((event: ICanvasEvent) => {
    toolManagerRef.current?.handlePointerMove(event);
  }, []);

  const handlePointerUp = useCallback((event: ICanvasEvent) => {
    toolManagerRef.current?.handlePointerUp(event);
  }, []);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    toolManagerRef.current?.handleKeyDown(event);
  }, []);

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    toolManagerRef.current?.handleKeyUp(event);
  }, []);

  // Get current cursor
  const getCurrentCursor = useCallback(() => {
    return toolManagerRef.current?.getCurrentCursor() || "default";
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      toolManagerRef.current?.destroy();
    };
  }, []);

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown,
    handleKeyUp,
    getCurrentCursor,
    toolManager: toolManagerRef.current,
    currentTool,
  };
};
