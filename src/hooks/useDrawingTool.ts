// ============================================================================
// DRAWING TOOL HOOK
// ============================================================================

import { useCallback, useEffect, useRef } from "react";
import { useDispatch, useSelector, useStore } from "react-redux";
import type { RootState } from "../app/store";
import type { ICanvasEvent, ICanvasElement, ID } from "../types";
import { BrushTool, ToolManager } from "../libs";
import type { IToolManagerCallbacks } from "../libs";
import {
  selectCurrentTool,
  selectBrushTool,
} from "../features/tools/selectors";
import { updatePage } from "../features/projects/reducer";

export const useDrawingTool = () => {
  const dispatch = useDispatch();
  const store = useStore<RootState>();
  const currentTool = useSelector(selectCurrentTool);
  const brushToolConfig = useSelector(selectBrushTool);

  const toolManagerRef = useRef<ToolManager | null>(null);
  const brushToolRef = useRef<BrushTool | null>(null);

  // Tool manager callbacks - use store.getState() to get fresh state
  const toolCallbacks: IToolManagerCallbacks = {
    onElementCreate: (element: ICanvasElement) => {
      // Get fresh state from store
      const state = store.getState();
      const currentProject = state.projects.currentProject;
      const currentPageId = state.projects.currentPageId;

      if (!currentProject || !currentPageId) return;

      const currentPage = currentProject.pages.find(
        (p) => p.id === currentPageId
      );
      if (!currentPage) return;

      // Add element to current page with fresh elements array
      const updatedElements = [...currentPage.elements, element];

      dispatch(
        updatePage({
          projectId: currentProject.id,
          pageId: currentPageId,
          updates: { elements: updatedElements },
        })
      );
    },

    onElementUpdate: (
      elementId: ID,
      updatedElement: Partial<ICanvasElement>
    ) => {
      console.log("🔄 Updating element:", elementId);

      // Get fresh state from store
      const state = store.getState();
      const currentProject = state.projects.currentProject;
      const currentPageId = state.projects.currentPageId;

      if (!currentProject || !currentPageId) return;

      const currentPage = currentProject.pages.find(
        (p) => p.id === currentPageId
      );
      if (!currentPage) return;

      // Replace element in current page with fresh elements array
      const updatedElements = currentPage.elements.map((el) =>
        el.id === elementId ? (updatedElement as ICanvasElement) : el
      );

      dispatch(
        updatePage({
          projectId: currentProject.id,
          pageId: currentPageId,
          updates: { elements: updatedElements },
        })
      );
    },
    onElementComplete: (element: ICanvasElement) => {
      console.log("✅ Element completed:", element);
      // Additional completion logic can be added here
    },

    onToolChange: (toolType) => {
      console.log("🔧 Tool changed to:", toolType);
    },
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
      // Might not need to destroy because once element recreate the tool manager will recreate as well.
      // toolManagerRef.current?.destroy();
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
