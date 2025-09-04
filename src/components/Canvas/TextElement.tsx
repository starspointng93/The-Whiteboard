// ============================================================================
// TEXT ELEMENT RENDERER
// ============================================================================

import { Text, Rect, Group } from "react-konva";
import { useDispatch } from "react-redux";
import { setEditingElement, clearEditing } from "../../features/canvas/reducer";
import { updatePage } from "../../features/projects/reducer";
import { useCurrentProject, usePageNavigation } from "../../hooks";
import type { ITextElement } from "../../types";
import { Html } from "react-konva-utils";

export interface TextElementProps {
  element: ITextElement;
  isSelected?: boolean;
  onSelect?: (elementId: string) => void;
  isEditing?: boolean;
}

const TextElement: React.FC<TextElementProps> = ({
  element,
  isSelected = false,
  onSelect,
  isEditing = false,
}) => {
  const dispatch = useDispatch();
  const { currentProject } = useCurrentProject();
  const { currentPage } = usePageNavigation();

  const handleClick = () => {
    if (onSelect) {
      onSelect(element.id);
    }
  };

  const handleDoubleClick = () => {
    dispatch(setEditingElement(element.id));
  };

  const handleTextChange = (newText: string) => {
    if (!currentProject || !currentPage) return;

    const updatedElements = currentPage.elements.map((el) =>
      el.id === element.id
        ? { ...el, text: newText, updatedAt: Date.now() }
        : el
    );

    dispatch(
      updatePage({
        projectId: currentProject.id,
        pageId: currentPage.id,
        updates: { elements: updatedElements },
      })
    );
  };

  const handleEditComplete = () => {
    dispatch(clearEditing());
  };

  const textProps = {
    x: element.position.x,
    y: element.position.y,
    text: element.text,
    fontSize: element.fontSize,
    fontFamily: element.fontFamily,
    fontStyle: element.fontStyle,
    fontWeight: element.fontWeight,
    fill: element.color,
    align: element.textAlign,
    width: element.size.width,
    height: element.size.height,
    opacity: element.opacity,
    visible: element.visible,
    rotation: element.rotation,
    onClick: handleClick,
    onTap: handleClick, // For touch devices
    onDblClick: handleDoubleClick,
    onDblTap: handleDoubleClick, // For touch devices
  };

  return (
    <Group>
      {/* Text element */}
      {!isEditing && <Text {...textProps} />}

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
          listening={false} // Don't interfere with text interactions
        />
      )}

      {/* Editing indicator */}
      {isEditing && (
        <Rect
          x={element.position.x - 1}
          y={element.position.y - 1}
          width={element.size.width + 2}
          height={element.size.height + 2}
          stroke="#4caf50"
          strokeWidth={1}
          fill="rgba(76, 175, 80, 0.1)"
          listening={false}
        />
      )}
      {isEditing && (
        <Html groupProps={{ x: element.position.x, y: element.position.y }}>
          <input
            type="text"
            defaultValue={element.text}
            autoFocus
            style={{
              fontSize: `${element.fontSize}px`,
              fontFamily: element.fontFamily,
              fontWeight: element.fontWeight,
              fontStyle: element.fontStyle,
              color: element.color,
              textAlign: element.textAlign,
              width: `${element.size.width}px`,
              height: `${element.size.height}px`,
              border: "none",
              outline: "none",
              background: "transparent",
              padding: "0",
              margin: "0",
            }}
            onChange={(e) => handleTextChange(e.target.value)}
            onBlur={handleEditComplete}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === "Escape") {
                handleEditComplete();
              }
            }}
          />
        </Html>
      )}
    </Group>
  );
};

export default TextElement;
