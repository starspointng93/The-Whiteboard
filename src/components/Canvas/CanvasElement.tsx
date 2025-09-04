// ============================================================================
// CANVAS ELEMENT RENDERER
// ============================================================================

import type { ICanvasElement, IBrushElement, IShapeElement } from "../../types";
import BrushElement from "./BrushElement";
import ShapeElement from "./ShapeElement";

export interface CanvasElementProps {
  element: ICanvasElement;
  isSelected?: boolean;
  onSelect?: (elementId: string) => void;
}

const CanvasElement: React.FC<CanvasElementProps> = ({
  element,
  isSelected = false,
  onSelect,
}) => {
  switch (element.type) {
    case "brush":
      return (
        <BrushElement
          element={element as IBrushElement}
          isSelected={isSelected}
          onSelect={onSelect}
        />
      );

    case "shape":
      return (
        <ShapeElement
          element={element as IShapeElement}
          isSelected={isSelected}
          onSelect={() => onSelect?.(element.id)}
        />
      );

    case "text":
      // TODO: Implement text element renderer
      return null;

    case "image":
      // TODO: Implement image element renderer
      return null;

    default:
      console.warn(`Unknown element type: ${(element as any).type}`);
      return null;
  }
};

export default CanvasElement;
