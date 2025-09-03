// ============================================================================
// DRAWING TOOLBAR COMPONENT
// ============================================================================

import { Box, Paper, IconButton, Tooltip, Divider } from "@mui/material";
import {
  NearMe as SelectIcon,
  Brush as BrushIcon,
  Rectangle as RectangleIcon,
  TextFields as TextIcon,
  AutoFixHigh as EraserIcon,
  Undo as UndoIcon,
  Redo as RedoIcon,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import type { ToolType } from "../../types";
import { setCurrentTool } from "../../features/tools/reducer";
import { selectCurrentTool } from "../../features/tools/selectors";

export interface ToolbarProps {
  position?: "left" | "right" | "top" | "bottom";
  orientation?: "horizontal" | "vertical";
  compact?: boolean;
  className?: string;
}

const Toolbar: React.FC<ToolbarProps> = ({
  position = "left",
  orientation = "vertical",
  compact = false,
  className,
}) => {
  const dispatch = useDispatch();
  const currentTool = useSelector(selectCurrentTool);

  const isVertical = orientation === "vertical";

  // Tool selection handlers
  const handleToolSelect = (toolType: ToolType) => {
    dispatch(setCurrentTool(toolType));
  };

  // Get position styles
  const getPositionStyles = () => {
    const baseStyles = {
      position: "absolute" as const,
      zIndex: 1000,
    };

    switch (position) {
      case "left":
        return {
          ...baseStyles,
          left: 16,
          top: "50%",
          transform: "translateY(-50%)",
        };
      case "right":
        return {
          ...baseStyles,
          right: 16,
          top: "50%",
          transform: "translateY(-50%)",
        };
      case "top":
        return {
          ...baseStyles,
          top: 16,
          left: "50%",
          transform: "translateX(-50%)",
        };
      case "bottom":
        return {
          ...baseStyles,
          bottom: 16,
          left: "50%",
          transform: "translateX(-50%)",
        };
      default:
        return {
          ...baseStyles,
          left: 16,
          top: "50%",
          transform: "translateY(-50%)",
        };
    }
  };

  return (
    <Paper
      className={className}
      elevation={3}
      sx={{
        ...getPositionStyles(),
        display: "flex",
        flexDirection: isVertical ? "column" : "row",
        alignItems: "center",
        gap: compact ? 0.5 : 1,
        p: compact ? 1 : 1.5,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(8px)",
        borderRadius: 2,
        border: "1px solid rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* Selection Tool */}
      <Tooltip title="Select (V)" placement={isVertical ? "right" : "top"}>
        <IconButton
          onClick={() => handleToolSelect("select")}
          color={currentTool === "select" ? "primary" : "default"}
          size={compact ? "small" : "medium"}
          sx={{
            backgroundColor:
              currentTool === "select" ? "primary.light" : "transparent",
            "&:hover": {
              backgroundColor:
                currentTool === "select" ? "primary.light" : "action.hover",
            },
          }}
        >
          <SelectIcon fontSize={compact ? "small" : "medium"} />
        </IconButton>
      </Tooltip>

      {/* Brush Tool */}
      <Tooltip title="Brush (B)" placement={isVertical ? "right" : "top"}>
        <IconButton
          onClick={() => handleToolSelect("brush")}
          color={currentTool === "brush" ? "primary" : "default"}
          size={compact ? "small" : "medium"}
          sx={{
            backgroundColor:
              currentTool === "brush" ? "primary.light" : "transparent",
            "&:hover": {
              backgroundColor:
                currentTool === "brush" ? "primary.light" : "action.hover",
            },
          }}
        >
          <BrushIcon fontSize={compact ? "small" : "medium"} />
        </IconButton>
      </Tooltip>

      {/* Shape Tool */}
      <Tooltip title="Shapes (S)" placement={isVertical ? "right" : "top"}>
        <IconButton
          onClick={() => handleToolSelect("shape")}
          color={currentTool === "shape" ? "primary" : "default"}
          size={compact ? "small" : "medium"}
          sx={{
            backgroundColor:
              currentTool === "shape" ? "primary.light" : "transparent",
            "&:hover": {
              backgroundColor:
                currentTool === "shape" ? "primary.light" : "action.hover",
            },
          }}
        >
          <RectangleIcon fontSize={compact ? "small" : "medium"} />
        </IconButton>
      </Tooltip>

      {/* Text Tool */}
      <Tooltip title="Text (T)" placement={isVertical ? "right" : "top"}>
        <IconButton
          onClick={() => handleToolSelect("text")}
          color={currentTool === "text" ? "primary" : "default"}
          size={compact ? "small" : "medium"}
          sx={{
            backgroundColor:
              currentTool === "text" ? "primary.light" : "transparent",
            "&:hover": {
              backgroundColor:
                currentTool === "text" ? "primary.light" : "action.hover",
            },
          }}
        >
          <TextIcon fontSize={compact ? "small" : "medium"} />
        </IconButton>
      </Tooltip>

      {/* Eraser Tool */}
      <Tooltip title="Eraser (E)" placement={isVertical ? "right" : "top"}>
        <IconButton
          onClick={() => handleToolSelect("eraser")}
          color={currentTool === "eraser" ? "primary" : "default"}
          size={compact ? "small" : "medium"}
          sx={{
            backgroundColor:
              currentTool === "eraser" ? "primary.light" : "transparent",
            "&:hover": {
              backgroundColor:
                currentTool === "eraser" ? "primary.light" : "action.hover",
            },
          }}
        >
          <EraserIcon fontSize={compact ? "small" : "medium"} />
        </IconButton>
      </Tooltip>

      {!compact && (
        <>
          <Divider
            orientation={isVertical ? "horizontal" : "vertical"}
            flexItem
            sx={{ my: isVertical ? 1 : 0, mx: isVertical ? 0 : 1 }}
          />

          {/* Undo/Redo */}
          <Tooltip
            title="Undo (Ctrl+Z)"
            placement={isVertical ? "right" : "top"}
          >
            <IconButton size="medium">
              <UndoIcon />
            </IconButton>
          </Tooltip>

          <Tooltip
            title="Redo (Ctrl+Y)"
            placement={isVertical ? "right" : "top"}
          >
            <IconButton size="medium">
              <RedoIcon />
            </IconButton>
          </Tooltip>
        </>
      )}
    </Paper>
  );
};

export default Toolbar;
