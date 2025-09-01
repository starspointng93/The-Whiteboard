// ============================================================================
// GEOMETRY UTILITY FUNCTIONS
// ============================================================================

import type { Position, Size } from "../types";

/**
 * Rotate a point around a center
 */
export const rotatePoint = (
  point: Position,
  center: Position,
  angle: number
): Position => {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const dx = point.x - center.x;
  const dy = point.y - center.y;

  return {
    x: center.x + dx * cos - dy * sin,
    y: center.y + dx * sin + dy * cos,
  };
};

/**
 * Get bounding box of multiple points
 */
export const getBoundingBox = (
  points: Position[]
): { position: Position; size: Size } => {
  if (points.length === 0) {
    return { position: { x: 0, y: 0 }, size: { width: 0, height: 0 } };
  }

  let minX = points[0].x;
  let minY = points[0].y;
  let maxX = points[0].x;
  let maxY = points[0].y;

  for (const point of points) {
    minX = Math.min(minX, point.x);
    minY = Math.min(minY, point.y);
    maxX = Math.max(maxX, point.x);
    maxY = Math.max(maxY, point.y);
  }

  return {
    position: { x: minX, y: minY },
    size: { width: maxX - minX, height: maxY - minY },
  };
};
