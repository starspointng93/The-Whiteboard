// ============================================================================
// CANVAS UTILITY FUNCTIONS
// ============================================================================

import type { Position, Size } from "../types";

/**
 * Calculate distance between two points
 */
export const getDistance = (point1: Position, point2: Position): number => {
  const dx = point2.x - point1.x;
  const dy = point2.y - point1.y;
  return Math.sqrt(dx * dx + dy * dy);
};

/**
 * Check if a point is inside a rectangle
 */
export const isPointInRect = (
  point: Position,
  rectPos: Position,
  rectSize: Size
): boolean => {
  return (
    point.x >= rectPos.x &&
    point.x <= rectPos.x + rectSize.width &&
    point.y >= rectPos.y &&
    point.y <= rectPos.y + rectSize.height
  );
};

/**
 * Generate unique ID
 */
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
