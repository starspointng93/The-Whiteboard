// ============================================================================
// CANVAS CUSTOM HOOK
// ============================================================================

import { useCallback, useState } from "react";
import type { ICanvasState } from "../types";

/**
 * Custom hook for canvas state management
 */
export const useCanvas = () => {
  const [canvasState, setCanvasState] = useState<Partial<ICanvasState>>({
    zoom: 1,
    pan: { x: 0, y: 0 },
    selectedElements: [],
    isDrawing: false,
    isDragging: false,
  });

  const updateCanvasState = useCallback((updates: Partial<ICanvasState>) => {
    setCanvasState((prev) => ({ ...prev, ...updates }));
  }, []);

  return {
    canvasState,
    updateCanvasState,
  };
};
