// ============================================================================
// BRUSH ELEMENT RENDERER
// ============================================================================

import { Line } from "react-konva";
import type { IBrushElement } from "../../types";

export interface BrushElementProps {
  element: IBrushElement;
  isSelected?: boolean;
  onSelect?: (elementId: string) => void;
}

const BrushElement: React.FC<BrushElementProps> = ({
  element,
  isSelected = false,
  onSelect,
}) => {
  // Convert points array to flat array for Konva Line
  const points = element.points.reduce<number[]>((acc, point) => {
    acc.push(point.x, point.y);
    return acc;
  }, []);

  const handleClick = () => {
    onSelect?.(element.id);
  };

  return (
    <Line
      id={element.id}
      points={points}
      stroke={element.color}
      strokeWidth={element.strokeWidth}
      lineCap={element.lineCap}
      lineJoin={element.lineJoin}
      opacity={element.opacity}
      visible={element.visible}
      rotation={element.rotation}
      scaleX={element.scale.x}
      scaleY={element.scale.y}
      x={element.position.x}
      y={element.position.y}
      listening={!element.locked}
      onClick={handleClick}
      onTap={handleClick}
      shadowColor={isSelected ? "#0066ff" : undefined}
      shadowBlur={isSelected ? 5 : 0}
      shadowOpacity={isSelected ? 0.6 : 0}
      tension={0.5} // Smooth curves
      bezier={false} // Use straight lines between points for now
    />
  );
};

export default BrushElement;
