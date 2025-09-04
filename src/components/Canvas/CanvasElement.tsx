// ============================================================================
// CANVAS ELEMENT RENDERER
// ============================================================================

import type {
  ICanvasElement,
  IBrushElement,
  IShapeElement,
  ITextElement,
} from "../../types";
import BrushElement from "./BrushElement";
import ShapeElement from "./ShapeElement";
import TextElement from "./TextElement";

export interface CanvasElementProps {
  element: ICanvasElement;
  isSelected?: boolean;
  isEditing?: boolean;
  onSelect?: (elementId: string) => void;
}

const CanvasElement: React.FC<CanvasElementProps> = ({
  element,
  isSelected = false,
  isEditing = false,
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
      return (
        <TextElement
          element={element as ITextElement}
          isSelected={isSelected}
          isEditing={isEditing}
          onSelect={() => onSelect?.(element.id)}
        />
      );

    case "image":
      // TODO: Implement image element renderer
      return null;

    default:
      console.warn(`Unknown element type: ${(element as any).type}`);
      return null;
  }
};

export default CanvasElement;
