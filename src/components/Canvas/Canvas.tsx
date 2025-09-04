// ============================================================================
// CANVAS COMPONENT
// ============================================================================

import { useRef, useEffect, useCallback, useState } from "react";
import { Stage, Layer, Line } from "react-konva";
import { Box } from "@mui/material";
import type { ICanvasEvent, Position, Size } from "../../types";
import {
  useCanvas,
  usePageNavigation,
  useDrawingTool,
  useCurrentProject,
} from "../../hooks";
import { useSelector, useDispatch } from "react-redux";
import { selectEditingElementId } from "../../features/canvas/selectors";
import { clearEditing } from "../../features/canvas/reducer";
import { updatePage } from "../../features/projects/reducer";
import type { ICanvasElement } from "../../types";
import { MIN_ZOOM, MAX_ZOOM, ZOOM_STEP } from "../../constants";
import ZoomControls from "./ZoomControls";
import CanvasElement from "./CanvasElement";
import { Toolbar } from "../Toolbar";

export interface CanvasProps {
  width?: number;
  height?: number;
  className?: string;
}

const Canvas: React.FC<CanvasProps> = ({ className }) => {
  const stageRef = useRef<any>(null);
  const layerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const dispatch = useDispatch();
  const editingElementId = useSelector(selectEditingElementId);
  const { currentProject } = useCurrentProject();

  // Helper function to check if an element intersects with the eraser
  const isElementIntersectingWithEraser = useCallback(
    (
      element: ICanvasElement,
      eraserPosition: Position,
      eraserSize: number
    ): boolean => {
      const eraserRadius = eraserSize / 2;

      // Calculate element bounds based on element type
      let elementWidth = 0;
      let elementHeight = 0;

      if (
        element.type === "shape" ||
        element.type === "text" ||
        element.type === "image"
      ) {
        elementWidth = (element as any).size?.width || 0;
        elementHeight = (element as any).size?.height || 0;
      } else if (element.type === "brush") {
        // For brush elements, calculate bounds from points
        const points = (element as any).points || [];
        if (points.length > 0) {
          const xs = points.map((p: Position) => p.x);
          const ys = points.map((p: Position) => p.y);
          elementWidth = Math.max(...xs) - Math.min(...xs);
          elementHeight = Math.max(...ys) - Math.min(...ys);
        }
      }

      const elementBounds = {
        left: element.position.x,
        top: element.position.y,
        right: element.position.x + elementWidth,
        bottom: element.position.y + elementHeight,
      };

      // Check if eraser circle intersects with element rectangle
      const closestX = Math.max(
        elementBounds.left,
        Math.min(eraserPosition.x, elementBounds.right)
      );
      const closestY = Math.max(
        elementBounds.top,
        Math.min(eraserPosition.y, elementBounds.bottom)
      );

      const distanceX = eraserPosition.x - closestX;
      const distanceY = eraserPosition.y - closestY;
      const distanceSquared = distanceX * distanceX + distanceY * distanceY;

      return distanceSquared <= eraserRadius * eraserRadius;
    },
    []
  );

  // Canvas state and controls
  const {
    zoom,
    pan,
    isDrawing,
    isDragging,
    showGrid,
    gridSize,
    clearElementSelection,
    stopDrawing,
    startDragging,
    stopDragging,
    panTo,
    setZoomLevel,
    zoomIn,
    zoomOut,
    zoomToFit,
    zoomToActualSize,
    toggleGridVisibility,
  } = useCanvas();

  // Project state
  const { currentPage } = usePageNavigation();

  // Drawing tool integration
  const {
    handlePointerDown: handleToolPointerDown,
    handlePointerMove: handleToolPointerMove,
    handlePointerUp: handleToolPointerUp,
    handleKeyDown: handleToolKeyDown,
    getCurrentCursor: getToolCursor,
  } = useDrawingTool(layerRef);

  // Local state for container dimensions
  const [containerSize, setContainerSize] = useState<Size>({
    width: 800,
    height: 600,
  });

  // Update container size on resize
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerSize({
          width: rect.width,
          height: rect.height,
        });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Handle erasing events from EraserTool
  useEffect(() => {
    const handleCanvasErase = (event: CustomEvent) => {
      const { position, size } = event.detail;

      if (!currentPage?.elements) return;

      // Find elements that intersect with the eraser
      const elementsToRemove: string[] = [];

      currentPage.elements.forEach((element) => {
        if (isElementIntersectingWithEraser(element, position, size)) {
          elementsToRemove.push(element.id);
        }
      });

      // Remove intersecting elements
      if (elementsToRemove.length > 0) {
        const updatedElements = currentPage.elements.filter(
          (element) => !elementsToRemove.includes(element.id)
        );

        if (currentProject && currentPage) {
          dispatch(
            updatePage({
              projectId: currentProject.id,
              pageId: currentPage.id,
              updates: { elements: updatedElements },
            })
          );
        }
      }
    };

    window.addEventListener("canvas-erase", handleCanvasErase as EventListener);
    return () => {
      window.removeEventListener(
        "canvas-erase",
        handleCanvasErase as EventListener
      );
    };
  }, [currentProject, currentPage, dispatch]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle shortcuts when canvas container is focused or no input is focused
      const activeElement = document.activeElement;
      const isInputFocused =
        activeElement?.tagName === "INPUT" ||
        activeElement?.tagName === "TEXTAREA" ||
        (activeElement as HTMLElement)?.contentEditable === "true";

      if (isInputFocused) return;

      // Handle escape key to exit editing mode
      if (e.key === "Escape" && editingElementId) {
        e.preventDefault();
        dispatch(clearEditing());
        return;
      }

      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case "=":
          case "+":
            e.preventDefault();
            zoomIn();
            break;
          case "-":
            e.preventDefault();
            zoomOut();
            break;
          case "0":
            e.preventDefault();
            zoomToFit();
            break;
          case "1":
            e.preventDefault();
            zoomToActualSize();
            break;
          case "g":
          case "G":
            e.preventDefault();
            toggleGridVisibility();
            break;
        }
      }

      // Space bar for panning mode
      if (e.code === "Space" && !e.repeat) {
        e.preventDefault();
        startDragging();
      }

      // Delegate to drawing tool for tool-specific shortcuts
      handleToolKeyDown(e);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        stopDragging();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [
    zoomIn,
    zoomOut,
    zoomToFit,
    zoomToActualSize,
    toggleGridVisibility,
    handleToolKeyDown,
    startDragging,
    stopDragging,
    editingElementId,
    dispatch,
  ]);

  // Touch state for multi-touch gestures
  const [lastTouchDistance, setLastTouchDistance] = useState<number | null>(
    null
  );
  const [lastTouchCenter, setLastTouchCenter] = useState<Position | null>(null);

  // Helper function to get touch distance and center
  const getTouchInfo = (touches: TouchList) => {
    if (touches.length < 2) return null;

    const touch1 = touches[0];
    const touch2 = touches[1];

    const distance = Math.sqrt(
      Math.pow(touch2.clientX - touch1.clientX, 2) +
        Math.pow(touch2.clientY - touch1.clientY, 2)
    );

    const center = {
      x: (touch1.clientX + touch2.clientX) / 2,
      y: (touch1.clientY + touch2.clientY) / 2,
    };

    return { distance, center };
  };

  // Handle mouse/touch events
  const handlePointerDown = useCallback(
    (e: any) => {
      const stage = e.target.getStage();
      const pointerPosition = stage.getPointerPosition();

      if (!pointerPosition) return;

      const canvasEvent: ICanvasEvent = {
        type: "mousedown",
        position: {
          x: (pointerPosition.x - pan.x) / zoom,
          y: (pointerPosition.y - pan.y) / zoom,
        },
        ctrlKey: e.evt.ctrlKey || false,
        shiftKey: e.evt.shiftKey || false,
        altKey: e.evt.altKey || false,
      };

      // Handle touch events
      if (e.evt.type === "touchstart") {
        const touches = e.evt.touches;
        if (touches.length === 2) {
          // Two-finger touch - prepare for pinch zoom
          const touchInfo = getTouchInfo(touches);
          if (touchInfo) {
            setLastTouchDistance(touchInfo.distance);
            setLastTouchCenter(touchInfo.center);
          }
          return;
        } else if (touches.length === 1) {
          // Single touch - delegate to drawing tool
          handleToolPointerDown(canvasEvent);
        }
      } else {
        // Mouse events
        // Clear selection if clicking on empty area
        if (e.target === stage) {
          clearElementSelection();
        }

        // Handle different mouse buttons
        if (e.evt.button === 0) {
          // Left click - delegate to drawing tool
          handleToolPointerDown(canvasEvent);
        } else if (e.evt.button === 1) {
          // Middle click - start panning
          startDragging();
          e.evt.preventDefault();
        }
      }

      console.log("Canvas pointer down:", canvasEvent);
    },
    [clearElementSelection, handleToolPointerDown, startDragging, zoom, pan]
  );

  const handlePointerMove = useCallback(
    (e: any) => {
      const stage = e.target.getStage();
      const pointerPosition = stage.getPointerPosition();

      if (!pointerPosition) return;

      const canvasEvent: ICanvasEvent = {
        type: "mousemove",
        position: {
          x: (pointerPosition.x - pan.x) / zoom,
          y: (pointerPosition.y - pan.y) / zoom,
        },
        ctrlKey: e.evt.ctrlKey || false,
        shiftKey: e.evt.shiftKey || false,
        altKey: e.evt.altKey || false,
      };

      // Handle touch gestures
      if (e.evt.type === "touchmove") {
        const touches = e.evt.touches;

        if (touches.length === 2) {
          // Two-finger pinch zoom
          const touchInfo = getTouchInfo(touches);
          if (touchInfo && lastTouchDistance && lastTouchCenter) {
            e.evt.preventDefault();

            // Calculate zoom change
            const scaleChange = touchInfo.distance / lastTouchDistance;
            const newZoom = Math.max(
              MIN_ZOOM,
              Math.min(MAX_ZOOM, zoom * scaleChange)
            );

            // Calculate pan change to zoom towards touch center
            const containerRect = containerRef.current?.getBoundingClientRect();
            if (containerRect) {
              const touchCenterRelative = {
                x: touchInfo.center.x - containerRect.left,
                y: touchInfo.center.y - containerRect.top,
              };

              const mousePointTo = {
                x: (touchCenterRelative.x - pan.x) / zoom,
                y: (touchCenterRelative.y - pan.y) / zoom,
              };

              const newPan = {
                x: touchCenterRelative.x - mousePointTo.x * newZoom,
                y: touchCenterRelative.y - mousePointTo.y * newZoom,
              };

              setZoomLevel(newZoom);
              panTo(newPan);
            }

            setLastTouchDistance(touchInfo.distance);
            setLastTouchCenter(touchInfo.center);
          }
          return;
        } else if (touches.length === 1 && isDragging) {
          // Single finger panning
          const deltaX = e.evt.movementX || 0;
          const deltaY = e.evt.movementY || 0;

          panTo({
            x: pan.x + deltaX,
            y: pan.y + deltaY,
          });
        }
      } else {
        // Mouse events
        // Handle panning
        if (isDragging && (e.evt.buttons === 4 || e.evt.buttons === 1)) {
          // Middle mouse button or left mouse with space key
          const deltaX = e.evt.movementX;
          const deltaY = e.evt.movementY;

          panTo({
            x: pan.x + deltaX,
            y: pan.y + deltaY,
          });
        }

        // Handle drawing
        if (e.evt.buttons === 1 && !isDragging) {
          // Left mouse button (not panning) - delegate to drawing tool
          handleToolPointerMove(canvasEvent);
        }
      }
    },
    [
      panTo,
      setZoomLevel,
      handleToolPointerMove,
      zoom,
      pan,
      isDragging,
      isDrawing,
      lastTouchDistance,
      lastTouchCenter,
    ]
  );

  const handlePointerUp = useCallback(
    (e: any) => {
      const stage = e.target.getStage();
      const pointerPosition = stage.getPointerPosition();

      if (pointerPosition) {
        const canvasEvent: ICanvasEvent = {
          type: "mouseup",
          position: {
            x: (pointerPosition.x - pan.x) / zoom,
            y: (pointerPosition.y - pan.y) / zoom,
          },
          ctrlKey: e.evt.ctrlKey || false,
          shiftKey: e.evt.shiftKey || false,
          altKey: e.evt.altKey || false,
        };

        console.log("Canvas pointer up:", canvasEvent);
      }

      // Handle touch end
      if (e.evt.type === "touchend") {
        const touches = e.evt.touches;
        if (touches.length === 0) {
          // All fingers lifted
          setLastTouchDistance(null);
          setLastTouchCenter(null);
        }
      }

      // Delegate to drawing tool if applicable
      if (pointerPosition) {
        const canvasEvent: ICanvasEvent = {
          type: "mouseup",
          position: {
            x: (pointerPosition.x - pan.x) / zoom,
            y: (pointerPosition.y - pan.y) / zoom,
          },
          ctrlKey: e.evt.ctrlKey || false,
          shiftKey: e.evt.shiftKey || false,
          altKey: e.evt.altKey || false,
        };
        handleToolPointerUp(canvasEvent);
      }

      // End drawing and dragging
      stopDrawing();
      stopDragging();
    },
    [handleToolPointerUp, stopDrawing, stopDragging, zoom, pan]
  );

  // Handle wheel events for zooming
  const handleWheel = useCallback(
    (e: any) => {
      e.evt.preventDefault();

      const stage = e.target.getStage();
      const pointerPosition = stage.getPointerPosition();

      if (!pointerPosition) return;

      // Calculate zoom
      const scaleBy = 1 + ZOOM_STEP;
      const oldZoom = zoom;
      const newZoom = e.evt.deltaY > 0 ? oldZoom / scaleBy : oldZoom * scaleBy;

      // Clamp zoom
      const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, newZoom));

      if (clampedZoom === oldZoom) return;

      // Calculate new pan to zoom towards mouse position
      const mousePointTo = {
        x: (pointerPosition.x - pan.x) / oldZoom,
        y: (pointerPosition.y - pan.y) / oldZoom,
      };

      const newPan = {
        x: pointerPosition.x - mousePointTo.x * clampedZoom,
        y: pointerPosition.y - mousePointTo.y * clampedZoom,
      };

      // Use canvas hook methods
      setZoomLevel(clampedZoom);
      panTo(newPan);
    },
    [setZoomLevel, panTo, zoom, pan]
  );

  // Render grid if enabled
  const renderGrid = useCallback(() => {
    if (!showGrid) return null;

    const gridLines = [];
    const startX = Math.floor(-pan.x / (gridSize * zoom)) * gridSize;
    const endX = startX + Math.ceil(containerSize.width / zoom) + gridSize;
    const startY = Math.floor(-pan.y / (gridSize * zoom)) * gridSize;
    const endY = startY + Math.ceil(containerSize.height / zoom) + gridSize;

    // Vertical lines
    for (let x = startX; x < endX; x += gridSize) {
      gridLines.push(
        <Line
          key={`v-${x}`}
          points={[x, startY, x, endY]}
          stroke="#e0e0e0"
          strokeWidth={1 / zoom}
          listening={false}
        />
      );
    }

    // Horizontal lines
    for (let y = startY; y < endY; y += gridSize) {
      gridLines.push(
        <Line
          key={`h-${y}`}
          points={[startX, y, endX, y]}
          stroke="#e0e0e0"
          strokeWidth={1 / zoom}
          listening={false}
        />
      );
    }

    return gridLines;
  }, [showGrid, gridSize, zoom, pan, containerSize]);

  return (
    <Box
      ref={containerRef}
      className={className}
      sx={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        cursor: isDragging ? "grabbing" : getToolCursor(),
        backgroundColor: currentPage?.background || "#ffffff",
        position: "relative",
      }}
    >
      <Stage
        ref={stageRef}
        width={containerSize.width}
        height={containerSize.height}
        scaleX={zoom}
        scaleY={zoom}
        x={pan.x}
        y={pan.y}
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
        onWheel={handleWheel}
        draggable={false}
      >
        <Layer ref={layerRef}>
          {/* Grid */}
          {renderGrid()}

          {/* Canvas elements */}
          {currentPage?.elements?.map((element) => (
            <CanvasElement
              key={element.id}
              element={element}
              isSelected={false} // TODO: Connect to selection state
              isEditing={editingElementId === element.id}
              onSelect={(elementId) => {
                console.log("Element selected:", elementId);
                // TODO: Connect to selection actions
              }}
            />
          ))}
        </Layer>
      </Stage>

      {/* Drawing Toolbar */}
      <Toolbar position="left" orientation="vertical" />

      {/* Zoom Controls */}
      <ZoomControls position="bottom-right" />

      {/* Canvas info overlay */}
      <Box
        sx={{
          position: "absolute",
          bottom: 16,
          left: 16,
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          color: "white",
          px: 2,
          py: 1,
          borderRadius: 1,
          fontSize: "0.75rem",
          fontFamily: "monospace",
          pointerEvents: "none",
          display: { xs: "none", md: "block" },
        }}
      >
        Zoom: {Math.round(zoom * 100)}% | Pan: ({Math.round(pan.x)},{" "}
        {Math.round(pan.y)}){currentPage && ` | Page: ${currentPage.title}`}
      </Box>
    </Box>
  );
};

export default Canvas;
