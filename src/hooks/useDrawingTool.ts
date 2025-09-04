// ============================================================================
// DRAWING TOOL HOOK
// ============================================================================

import { useCallback, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { ICanvasEvent, ICanvasElement, ID } from "../types";
import {
  BrushTool,
  EyedropperTool,
  RectangleTool,
  CircleTool,
  TriangleTool,
  ArrowTool,
  TextTool,
  EraserTool,
  ToolManager,
} from "../libs";
import type { IToolManagerCallbacks } from "../libs";
import {
  selectCurrentTool,
  selectBrushTool,
  selectShapeTool,
  selectTextTool,
  selectEraserTool,
} from "../features/tools/selectors";
import { updatePage } from "../features/projects/reducer";
import { setBrushColor, setShapeFill } from "../features/tools/reducer";
import { useCurrentProject } from "./useCurrentProject";
import { usePageNavigation } from "./usePageNavigation";

export const useDrawingTool = (layerRef?: any) => {
  const dispatch = useDispatch();
  const currentTool = useSelector(selectCurrentTool);
  const brushToolConfig = useSelector(selectBrushTool);
  const shapeToolConfig = useSelector(selectShapeTool);
  const textToolConfig = useSelector(selectTextTool);
  const eraserToolConfig = useSelector(selectEraserTool);

  // Use custom hooks for project and page state
  const { currentProject } = useCurrentProject();
  const { currentPage } = usePageNavigation();

  const toolManagerRef = useRef<ToolManager | null>(null);
  const brushToolRef = useRef<BrushTool | null>(null);
  const eyedropperToolRef = useRef<EyedropperTool | null>(null);
  const rectangleToolRef = useRef<RectangleTool | null>(null);
  const circleToolRef = useRef<CircleTool | null>(null);
  const triangleToolRef = useRef<TriangleTool | null>(null);
  const arrowToolRef = useRef<ArrowTool | null>(null);
  const textToolRef = useRef<TextTool | null>(null);
  const eraserToolRef = useRef<EraserTool | null>(null);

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

  const onColorSampled = useCallback(
    (color: string) => {
      console.log("🎨 Color sampled:", color);

      // Update the appropriate color based on current tool
      if (
        currentTool === "rectangle" ||
        currentTool === "circle" ||
        currentTool === "triangle" ||
        currentTool === "arrow"
      ) {
        // For shape tools, update the shape fill color
        dispatch(setShapeFill(color));
      } else {
        // For brush and other tools, update brush color
        dispatch(setBrushColor(color));
      }
    },
    [dispatch, currentTool]
  );

  const onElementErase = useCallback(
    (elementId: ID) => {
      if (!currentProjectRef.current || !currentPageRef.current) return;

      const updatedElements = currentPageRef.current.elements.filter(
        (element) => element.id !== elementId
      );

      dispatch(
        updatePage({
          projectId: currentProjectRef.current.id,
          pageId: currentPageRef.current.id,
          updates: { elements: updatedElements },
        })
      );
    },
    [dispatch]
  );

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

    // Create and register eyedropper tool
    eyedropperToolRef.current = new EyedropperTool(
      { layerRef },
      {
        onElementCreate,
        onElementUpdate,
        onElementComplete,
      }
    );
    eyedropperToolRef.current.updateColorSampledCallback(onColorSampled);

    // Create and register shape tools
    rectangleToolRef.current = new RectangleTool(shapeToolConfig, {
      onElementCreate,
      onElementUpdate,
      onElementComplete,
    });

    circleToolRef.current = new CircleTool(shapeToolConfig, {
      onElementCreate,
      onElementUpdate,
      onElementComplete,
    });

    triangleToolRef.current = new TriangleTool(shapeToolConfig, {
      onElementCreate,
      onElementUpdate,
      onElementComplete,
    });

    arrowToolRef.current = new ArrowTool(shapeToolConfig, {
      onElementCreate,
      onElementUpdate,
      onElementComplete,
    });

    // Create and register text tool
    textToolRef.current = new TextTool(textToolConfig, {
      onElementCreate,
      onElementUpdate,
      onElementComplete,
    });

    // Create and register eraser tool
    eraserToolRef.current = new EraserTool(eraserToolConfig, {
      onElementCreate,
      onElementUpdate,
      onElementComplete,
      onElementErase,
    });

    // Register all tools
    toolManagerRef.current.registerTool("brush", brushToolRef.current);
    toolManagerRef.current.registerTool(
      "eyedropper",
      eyedropperToolRef.current
    );
    toolManagerRef.current.registerTool("rectangle", rectangleToolRef.current);
    toolManagerRef.current.registerTool("circle", circleToolRef.current);
    toolManagerRef.current.registerTool("triangle", triangleToolRef.current);
    toolManagerRef.current.registerTool("arrow", arrowToolRef.current);
    toolManagerRef.current.registerTool("text", textToolRef.current);
    toolManagerRef.current.registerTool("eraser", eraserToolRef.current);

    // Activate current tool
    toolManagerRef.current.activateTool(currentTool);
  }, [
    onElementCreate,
    onElementUpdate,
    onElementComplete,
    onToolChange,
    onColorSampled,
    brushToolConfig,
    shapeToolConfig,
    textToolConfig,
    eraserToolConfig,
    onElementErase,
    currentTool,
    layerRef,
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
