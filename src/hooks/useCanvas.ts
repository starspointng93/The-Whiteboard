// ============================================================================
// CANVAS HOOK
// ============================================================================

import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../app/store";
import type { Position, ID } from "../types";
import {
  setZoom,
  setPan,
  resetViewport,
  setSelectedElements,
  addToSelection,
  removeFromSelection,
  clearSelection,
  setClipboard,
  setDrawing,
  setDragging,
  toggleGrid,
  setGridSize,
  toggleSnapToGrid,
} from "../features/canvas/reducer";
import {
  selectCanvasState,
  selectViewport,
  selectHasSelection,
  selectCanCopy,
  selectCanPaste,
  selectIsInteracting,
} from "../features/canvas/selectors";
import { MIN_ZOOM, MAX_ZOOM, ZOOM_STEP } from "../constants";

export const useCanvas = () => {
  const dispatch = useDispatch();

  // Canvas state
  const canvasState = useSelector(selectCanvasState);
  const viewport = useSelector(selectViewport);
  const hasSelection = useSelector(selectHasSelection);
  const canCopy = useSelector(selectCanCopy);
  const canPaste = useSelector(selectCanPaste);
  const isInteracting = useSelector(selectIsInteracting);

  // Viewport controls
  const zoomIn = useCallback(() => {
    const newZoom = Math.min(MAX_ZOOM, canvasState.zoom * (1 + ZOOM_STEP));
    dispatch(setZoom(newZoom));
  }, [dispatch, canvasState.zoom]);

  const zoomOut = useCallback(() => {
    const newZoom = Math.max(MIN_ZOOM, canvasState.zoom * (1 - ZOOM_STEP));
    dispatch(setZoom(newZoom));
  }, [dispatch, canvasState.zoom]);

  const zoomToFit = useCallback(() => {
    // TODO: Implement zoom to fit based on canvas elements
    dispatch(resetViewport());
  }, [dispatch]);

  const setZoomLevel = useCallback(
    (newZoom: number) => {
      const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, newZoom));
      dispatch(setZoom(clampedZoom));
    },
    [dispatch]
  );

  const zoomToActualSize = useCallback(() => {
    dispatch(setZoom(1));
  }, [dispatch]);

  const panTo = useCallback(
    (position: Position) => {
      dispatch(setPan(position));
    },
    [dispatch]
  );

  const resetView = useCallback(() => {
    dispatch(resetViewport());
  }, [dispatch]);

  // Selection controls
  const selectElement = useCallback(
    (elementId: ID) => {
      dispatch(setSelectedElements([elementId]));
    },
    [dispatch]
  );

  const selectElements = useCallback(
    (elementIds: ID[]) => {
      dispatch(setSelectedElements(elementIds));
    },
    [dispatch]
  );

  const addElementToSelection = useCallback(
    (elementId: ID) => {
      dispatch(addToSelection(elementId));
    },
    [dispatch]
  );

  const removeElementFromSelection = useCallback(
    (elementId: ID) => {
      dispatch(removeFromSelection(elementId));
    },
    [dispatch]
  );

  const clearElementSelection = useCallback(() => {
    dispatch(clearSelection());
  }, [dispatch]);

  const selectAll = useCallback(() => {
    // TODO: Implement select all based on current page elements
    console.log("Select all elements");
  }, []);

  // Drawing state controls
  const startDrawing = useCallback(() => {
    dispatch(setDrawing(true));
  }, [dispatch]);

  const stopDrawing = useCallback(() => {
    dispatch(setDrawing(false));
  }, [dispatch]);

  const startDragging = useCallback(() => {
    dispatch(setDragging(true));
  }, [dispatch]);

  const stopDragging = useCallback(() => {
    dispatch(setDragging(false));
  }, [dispatch]);

  // Grid controls
  const toggleGridVisibility = useCallback(() => {
    dispatch(toggleGrid());
  }, [dispatch]);

  const updateGridSize = useCallback(
    (size: number) => {
      dispatch(setGridSize(size));
    },
    [dispatch]
  );

  const toggleGridSnapping = useCallback(() => {
    dispatch(toggleSnapToGrid());
  }, [dispatch]);

  // Clipboard operations
  const copySelection = useCallback(() => {
    // TODO: Implement copy based on selected elements
    console.log("Copy selected elements");
  }, []);

  const pasteFromClipboard = useCallback(() => {
    // TODO: Implement paste from clipboard
    console.log("Paste from clipboard");
  }, []);

  const cutSelection = useCallback(() => {
    // TODO: Implement cut (copy + delete)
    console.log("Cut selected elements");
  }, []);

  return {
    // State
    ...canvasState,
    viewport,
    hasSelection,
    canCopy,
    canPaste,
    isInteracting,

    // Viewport controls
    zoomIn,
    zoomOut,
    zoomToFit,
    zoomToActualSize,
    setZoomLevel,
    panTo,
    resetView,

    // Selection controls
    selectElement,
    selectElements,
    addElementToSelection,
    removeElementFromSelection,
    clearElementSelection,
    selectAll,

    // Drawing state controls
    startDrawing,
    stopDrawing,
    startDragging,
    stopDragging,

    // Grid controls
    toggleGridVisibility,
    updateGridSize,
    toggleGridSnapping,

    // Clipboard operations
    copySelection,
    pasteFromClipboard,
    cutSelection,
  };
};
