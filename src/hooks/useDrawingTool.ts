// ============================================================================
// DRAWING TOOL HOOK
// ============================================================================

import { useCallback, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { ICanvasEvent, ICanvasElement, ID } from "../types";
import { BrushTool, ToolManager } from "../libs";
import type { IToolManagerCallbacks } from "../libs";
import {
  selectCurrentTool,
  selectBrushTool,
} from "../features/tools/selectors";
import { updatePage } from "../features/projects/reducer";
import { useCurrentProject } from "./useCurrentProject";
import { usePageNavigation } from "./usePageNavigation";

export const useDrawingTool = () => {
  const dispatch = useDispatch();
  const currentTool = useSelector(selectCurrentTool);
  const brushToolConfig = useSelector(selectBrushTool);

  // Use custom hooks for project and page state
  const { currentProject } = useCurrentProject();
  const { currentPage } = usePageNavigation();

  const toolManagerRef = useRef<ToolManager | null>(null);
  const brushToolRef = useRef<BrushTool | null>(null);

  // Use refs to store current values to avoid stale closures
  const currentProjectRef = useRef(currentProject);
  const currentPageRef = useRef(currentPage);

  // Update refs when values change
  useEffect(() => {
    currentProjectRef.current = currentProject;
  }, [currentProject]);

  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  // Memoized callbacks using refs to avoid stale closures
  const onElementCreate = useCallback(
    (element: ICanvasElement) => {
      const project = currentProjectRef.current;
      const page = currentPageRef.current;

      if (!project || !page) return;

      // Add element to current page
      const updatedElements = [...page.elements, element];
      dispatch(
        updatePage({
          projectId: project.id,
          pageId: page.id,
          updates: { elements: updatedElements },
        })
      );
    },
    [dispatch]
  );

  const onElementUpdate = useCallback(
    (elementId: ID, updatedElement: Partial<ICanvasElement>) => {
      const project = currentProjectRef.current;
      const page = currentPageRef.current;

      if (!project || !page) return;

      // Replace element in current page with updated element
      const updatedElements = page.elements.map((el) =>
        el.id === elementId ? (updatedElement as ICanvasElement) : el
      );

      dispatch(
        updatePage({
          projectId: project.id,
          pageId: page.id,
          updates: { elements: updatedElements },
        })
      );
    },
    [dispatch]
  );

  const onElementComplete = useCallback((element: ICanvasElement) => {
    console.log("✅ Element completed:", element);
    // Additional completion logic can be added here
  }, []);

  const onToolChange = useCallback((toolType: string) => {
    console.log("🔧 Tool changed to:", toolType);
  }, []);

  // Tool manager callbacks object with memoized functions
  const toolCallbacks: IToolManagerCallbacks = {
    onElementCreate,
    onElementUpdate,
    onElementComplete,
    onToolChange,
  };

  // Initialize tool manager when callbacks or tool config changes
  useEffect(() => {
    // Recreate tool manager with fresh callbacks
    toolManagerRef.current = new ToolManager(toolCallbacks);

    // Create and register brush tool
    brushToolRef.current = new BrushTool(brushToolConfig, {
      onElementCreate,
      onElementUpdate,
      onElementComplete,
    });

    toolManagerRef.current.registerTool("brush", brushToolRef.current);

    // Activate current tool
    toolManagerRef.current.activateTool(currentTool);
  }, [
    onElementCreate,
    onElementUpdate,
    onElementComplete,
    onToolChange,
    brushToolConfig,
    currentTool,
  ]);

  // Note: Brush tool options and tool activation are handled in the main useEffect above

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
