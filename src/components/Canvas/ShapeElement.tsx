// ============================================================================
// SHAPE ELEMENT RENDERER
// ============================================================================

import { Rect, Circle, Line, Group } from "react-konva";
import type { IShapeElement } from "../../types";

export interface ShapeElementProps {
  element: IShapeElement;
  isSelected?: boolean;
  onSelect?: () => void;
}

const ShapeElement: React.FC<ShapeElementProps> = ({
  element,
  isSelected = false,
  onSelect,
}) => {
  const commonProps = {
    x: element.position.x,
    y: element.position.y,
    fill: element.fill,
    stroke: element.stroke,
    strokeWidth: element.strokeWidth,
    opacity: element.opacity,
    visible: element.visible,
    rotation: element.rotation,
    onClick: onSelect,
    onTap: onSelect, // For touch devices
  };

  const renderShape = () => {
    switch (element.shapeType) {
      case "rectangle":
        return (
          <Rect
            {...commonProps}
            width={element.size.width}
            height={element.size.height}
          />
        );

      case "circle":
        return (
          <Circle
            {...commonProps}
            radius={Math.min(element.size.width, element.size.height) / 2}
            x={element.position.x + element.size.width / 2}
            y={element.position.y + element.size.height / 2}
          />
        );

      case "triangle":
        const { width, height } = element.size;
        const { x, y } = element.position;

        // Triangle points: top center, bottom left, bottom right
        const points = [
          x + width / 2,
          y, // Top center
          x,
          y + height, // Bottom left
          x + width,
          y + height, // Bottom right
        ];

        return <Line {...commonProps} points={points} closed={true} />;

      case "arrow":
        const arrowWidth = element.size.width;
        const arrowHeight = element.size.height;
        const arrowX = element.position.x;
        const arrowY = element.position.y;

        // Arrow shape: shaft + arrowhead
        const shaftHeight = arrowHeight * 0.3;
        const headHeight = arrowHeight * 0.7;
        const headWidth = arrowWidth * 0.6;

        const arrowPoints = [
          // Shaft (left side)
          arrowX + (arrowWidth - shaftHeight) / 2,
          arrowY,
          arrowX + (arrowWidth - shaftHeight) / 2,
          arrowY + arrowHeight - headHeight,
          // Head (left side)
          arrowX + (arrowWidth - headWidth) / 2,
          arrowY + arrowHeight - headHeight,
          // Arrow tip
          arrowX + arrowWidth / 2,
          arrowY + arrowHeight,
          // Head (right side)
          arrowX + (arrowWidth + headWidth) / 2,
          arrowY + arrowHeight - headHeight,
          // Shaft (right side)
          arrowX + (arrowWidth + shaftHeight) / 2,
          arrowY + arrowHeight - headHeight,
          arrowX + (arrowWidth + shaftHeight) / 2,
          arrowY,
        ];

        return <Line {...commonProps} points={arrowPoints} closed={true} />;

      default:
        // Fallback to rectangle for unknown shapes
        return (
          <Rect
            {...commonProps}
            width={element.size.width}
            height={element.size.height}
          />
        );
    }
  };

  return (
    <Group>
      {renderShape()}
      {/* Selection indicator */}
      {isSelected && (
        <Rect
          x={element.position.x - 2}
          y={element.position.y - 2}
          width={element.size.width + 4}
          height={element.size.height + 4}
          stroke="#1976d2"
          strokeWidth={2}
          dash={[5, 5]}
          fill="transparent"
          listening={false} // Don't interfere with shape interactions
        />
      )}
    </Group>
  );
};

export default ShapeElement;
