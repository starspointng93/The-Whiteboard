// ============================================================================
// DRAWING TOOLBAR COMPONENT
// ============================================================================

import {
  Box,
  Paper,
  IconButton,
  Tooltip,
  Divider,
  Popover,
  Typography,
  Slider,
  FormControlLabel,
  Switch,
} from "@mui/material";
import {
  NearMe as SelectIcon,
  Brush as BrushIcon,
  Rectangle as RectangleIcon,
  Circle as CircleIcon,
  ChangeHistory as TriangleIcon,
  ArrowForward as ArrowIcon,
  TextFields as TextIcon,
  AutoFixHigh as EraserIcon,
  Undo as UndoIcon,
  Redo as RedoIcon,
  Grid3x3 as GridIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";
import { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { ToolType } from "../../types";
import {
  setCurrentTool,
  setBrushColor,
  setBrushStrokeWidth,
  setShapeType,
  setShapeFill,
  setShapeStroke,
  setTextFontSize,
  setTextColor,
  setTextFontFamily,
  setTextFontWeight,
  setTextFontStyle,
  setTextAlign,
  setEraserSize,
} from "../../features/tools/reducer";
import {
  selectCurrentTool,
  selectBrushTool,
  selectShapeTool,
  selectTextTool,
  selectEraserTool,
} from "../../features/tools/selectors";
import { useCanvas } from "../../hooks";
import { ColorPicker } from "../ColorPicker";
import { BrushSettings } from "../BrushSettings";
import { TextSettings } from "../TextSettings";
import { EraserSettings } from "../EraserSettings";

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
  const brushTool = useSelector(selectBrushTool);
  const shapeTool = useSelector(selectShapeTool);
  const textTool = useSelector(selectTextTool);
  const eraserTool = useSelector(selectEraserTool);
  const {
    showGrid,
    gridSize,
    snapToGrid,
    toggleGridVisibility,
    updateGridSize,
    toggleGridSnapping,
  } = useCanvas();

  const [gridSettingsAnchor, setGridSettingsAnchor] =
    useState<HTMLElement | null>(null);
  const [textSettingsAnchor, setTextSettingsAnchor] =
    useState<HTMLElement | null>(null);
  const [eraserSettingsAnchor, setEraserSettingsAnchor] =
    useState<HTMLElement | null>(null);

  const isVertical = orientation === "vertical";

  // Tool selection handlers
  const handleToolSelect = (toolType: ToolType) => {
    dispatch(setCurrentTool(toolType));
  };

  // Color change handler
  const handleColorChange = (color: string) => {
    dispatch(setBrushColor(color));
  };

  // Stroke width change handler
  const handleStrokeWidthChange = (strokeWidth: number) => {
    dispatch(setBrushStrokeWidth(strokeWidth));
  };

  // Shape tool selection handler
  const handleShapeToolSelect = (shapeType: typeof shapeTool.shapeType) => {
    dispatch(setShapeType(shapeType));
    dispatch(setCurrentTool(shapeType)); // Use shape type as tool type
  };

  // Shape color change handlers
  const handleShapeFillChange = (color: string) => {
    dispatch(setShapeFill(color));
  };

  const handleShapeStrokeChange = (color: string) => {
    dispatch(setShapeStroke(color));
  };

  // Text tool handlers
  const handleTextFontSizeChange = (size: number) => {
    dispatch(setTextFontSize(size));
  };

  const handleTextColorChange = (color: string) => {
    dispatch(setTextColor(color));
  };

  const handleTextFontFamilyChange = (family: string) => {
    dispatch(setTextFontFamily(family));
  };

  const handleTextFontWeightChange = (weight: "normal" | "bold") => {
    dispatch(setTextFontWeight(weight));
  };

  const handleTextFontStyleChange = (style: "normal" | "italic") => {
    dispatch(setTextFontStyle(style));
  };

  const handleTextAlignChange = (align: "left" | "center" | "right") => {
    dispatch(setTextAlign(align));
  };

  // Text settings popover handlers
  const handleTextSettingsOpen = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      setTextSettingsAnchor(event.currentTarget);
    },
    []
  );

  const handleTextSettingsClose = useCallback(() => {
    setTextSettingsAnchor(null);
  }, []);

  // Eraser settings popover handlers
  const handleEraserSettingsOpen = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      setEraserSettingsAnchor(event.currentTarget);
    },
    []
  );

  const handleEraserSettingsClose = useCallback(() => {
    setEraserSettingsAnchor(null);
  }, []);

  // Eraser tool handlers
  const handleEraserSizeChange = (size: number) => {
    dispatch(setEraserSize(size));
  };

  // Eyedropper activation handler
  const handleEyedropperActivate = () => {
    dispatch(setCurrentTool("eyedropper"));
  };

  // Grid toggle handler
  const handleGridToggle = () => {
    toggleGridVisibility();
  };

  // Grid settings handlers
  const handleGridSettingsClick = (event: React.MouseEvent<HTMLElement>) => {
    setGridSettingsAnchor(event.currentTarget);
  };

  const handleGridSettingsClose = () => {
    setGridSettingsAnchor(null);
  };

  const handleGridSizeChange = (_event: Event, value: number | number[]) => {
    const size = typeof value === "number" ? value : value[0];
    updateGridSize(size);
  };

  const handleSnapToggle = () => {
    toggleGridSnapping();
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
    <>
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
          // Scroll properties
          maxHeight: isVertical ? "calc(100vh - 200px)" : "auto",
          maxWidth: !isVertical ? "calc(100vw - 64px)" : "auto",
          overflowY: isVertical ? "auto" : "visible",
          overflowX: !isVertical ? "auto" : "visible",
          // Custom scrollbar styling
          "&::-webkit-scrollbar": {
            width: isVertical ? "6px" : "auto",
            height: !isVertical ? "6px" : "auto",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "rgba(0, 0, 0, 0.05)",
            borderRadius: "3px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(0, 0, 0, 0.2)",
            borderRadius: "3px",
            "&:hover": {
              backgroundColor: "rgba(0, 0, 0, 0.4)",
            },
          },
          // Smooth scrolling
          scrollBehavior: "smooth",
          // Hide scrollbar when not needed
          "&:not(:hover)::-webkit-scrollbar": {
            opacity: 0,
          },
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

        {/* Rectangle Tool */}
        <Tooltip title="Rectangle (R)" placement={isVertical ? "right" : "top"}>
          <IconButton
            onClick={() => handleShapeToolSelect("rectangle")}
            color={currentTool === "rectangle" ? "primary" : "default"}
            size={compact ? "small" : "medium"}
            sx={{
              backgroundColor:
                currentTool === "rectangle" ? "primary.light" : "transparent",
              "&:hover": {
                backgroundColor:
                  currentTool === "rectangle"
                    ? "primary.light"
                    : "action.hover",
              },
            }}
          >
            <RectangleIcon fontSize={compact ? "small" : "medium"} />
          </IconButton>
        </Tooltip>

        {/* Circle Tool */}
        <Tooltip title="Circle (C)" placement={isVertical ? "right" : "top"}>
          <IconButton
            onClick={() => handleShapeToolSelect("circle")}
            color={currentTool === "circle" ? "primary" : "default"}
            size={compact ? "small" : "medium"}
            sx={{
              backgroundColor:
                currentTool === "circle" ? "primary.light" : "transparent",
              "&:hover": {
                backgroundColor:
                  currentTool === "circle" ? "primary.light" : "action.hover",
              },
            }}
          >
            <CircleIcon fontSize={compact ? "small" : "medium"} />
          </IconButton>
        </Tooltip>

        {/* Triangle Tool */}
        <Tooltip title="Triangle (T)" placement={isVertical ? "right" : "top"}>
          <IconButton
            onClick={() => handleShapeToolSelect("triangle")}
            color={currentTool === "triangle" ? "primary" : "default"}
            size={compact ? "small" : "medium"}
            sx={{
              backgroundColor:
                currentTool === "triangle" ? "primary.light" : "transparent",
              "&:hover": {
                backgroundColor:
                  currentTool === "triangle" ? "primary.light" : "action.hover",
              },
            }}
          >
            <TriangleIcon fontSize={compact ? "small" : "medium"} />
          </IconButton>
        </Tooltip>

        {/* Arrow Tool */}
        <Tooltip title="Arrow (A)" placement={isVertical ? "right" : "top"}>
          <IconButton
            onClick={() => handleShapeToolSelect("arrow")}
            color={currentTool === "arrow" ? "primary" : "default"}
            size={compact ? "small" : "medium"}
            sx={{
              backgroundColor:
                currentTool === "arrow" ? "primary.light" : "transparent",
              "&:hover": {
                backgroundColor:
                  currentTool === "arrow" ? "primary.light" : "action.hover",
              },
            }}
          >
            <ArrowIcon fontSize={compact ? "small" : "medium"} />
          </IconButton>
        </Tooltip>

        {/* Text Tool */}
        <Tooltip title="Text (T)" placement={isVertical ? "right" : "top"}>
          <IconButton
            onClick={(event) => {
              handleToolSelect("text");
              if (currentTool === "text") {
                handleTextSettingsOpen(event);
              }
            }}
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
            onClick={(event) => {
              handleToolSelect("eraser");
              if (currentTool === "eraser") {
                handleEraserSettingsOpen(event);
              }
            }}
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

            {/* Color Picker */}
            <ColorPicker
              selectedColor={brushTool.color}
              onColorChange={handleColorChange}
              onEyedropperActivate={handleEyedropperActivate}
              mode={
                currentTool === "rectangle" ||
                currentTool === "circle" ||
                currentTool === "triangle" ||
                currentTool === "arrow"
                  ? "shape-fill"
                  : "brush"
              }
              shapeFillColor={shapeTool.fill}
              shapeStrokeColor={shapeTool.stroke}
              onShapeFillChange={handleShapeFillChange}
              onShapeStrokeChange={handleShapeStrokeChange}
              size={compact ? "small" : "medium"}
            />

            {/* Brush Settings */}
            <BrushSettings
              strokeWidth={brushTool.strokeWidth}
              onStrokeWidthChange={handleStrokeWidthChange}
              size={compact ? "small" : "medium"}
            />

            <Divider
              orientation={isVertical ? "horizontal" : "vertical"}
              flexItem
              sx={{ my: isVertical ? 1 : 0, mx: isVertical ? 0 : 1 }}
            />

            {/* Grid Toggle */}
            <Tooltip
              title={`${showGrid ? "Hide" : "Show"} Grid (Ctrl+G)`}
              placement={isVertical ? "right" : "top"}
            >
              <IconButton
                onClick={handleGridToggle}
                color={showGrid ? "primary" : "default"}
                size="medium"
                sx={{
                  backgroundColor: showGrid ? "primary.light" : "transparent",
                  "&:hover": {
                    backgroundColor: showGrid
                      ? "primary.light"
                      : "action.hover",
                  },
                }}
              >
                <GridIcon />
              </IconButton>
            </Tooltip>

            {/* Grid Settings */}
            <Tooltip
              title="Grid Settings"
              placement={isVertical ? "right" : "top"}
            >
              <IconButton
                onClick={handleGridSettingsClick}
                size="medium"
                sx={{
                  opacity: showGrid ? 1 : 0.5,
                }}
              >
                <SettingsIcon fontSize="small" />
              </IconButton>
            </Tooltip>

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

      {/* Grid Settings Popover */}
      <Popover
        open={Boolean(gridSettingsAnchor)}
        anchorEl={gridSettingsAnchor}
        onClose={handleGridSettingsClose}
        anchorOrigin={{
          vertical: "center",
          horizontal: isVertical ? "right" : "center",
        }}
        transformOrigin={{
          vertical: "center",
          horizontal: isVertical ? "left" : "center",
        }}
      >
        <Box sx={{ p: 3, minWidth: 250 }}>
          <Typography variant="subtitle2" gutterBottom>
            Grid Settings
          </Typography>

          {/* Grid Size Slider */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" gutterBottom>
              Grid Size: {gridSize}px
            </Typography>
            <Slider
              value={gridSize}
              onChange={handleGridSizeChange}
              min={5}
              max={100}
              step={5}
              valueLabelDisplay="auto"
              sx={{
                color: "primary.main",
              }}
            />
          </Box>

          {/* Snap to Grid Toggle */}
          <FormControlLabel
            control={
              <Switch
                checked={snapToGrid}
                onChange={handleSnapToggle}
                color="primary"
              />
            }
            label="Snap to Grid"
            sx={{
              "& .MuiFormControlLabel-label": {
                fontSize: "0.875rem",
              },
            }}
          />
        </Box>
      </Popover>

      {/* Text Settings Popover */}
      <Popover
        open={Boolean(textSettingsAnchor)}
        anchorEl={textSettingsAnchor}
        onClose={handleTextSettingsClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <Box sx={{ p: 1 }}>
          <TextSettings
            fontSize={textTool.fontSize}
            fontFamily={textTool.fontFamily}
            color={textTool.color}
            fontWeight={textTool.fontWeight}
            fontStyle={textTool.fontStyle}
            textAlign={textTool.textAlign}
            onFontSizeChange={handleTextFontSizeChange}
            onFontFamilyChange={handleTextFontFamilyChange}
            onColorChange={handleTextColorChange}
            onFontWeightChange={handleTextFontWeightChange}
            onFontStyleChange={handleTextFontStyleChange}
            onTextAlignChange={handleTextAlignChange}
            size={compact ? "small" : "medium"}
          />
        </Box>
      </Popover>

      {/* Eraser Settings Popover */}
      <Popover
        open={Boolean(eraserSettingsAnchor)}
        anchorEl={eraserSettingsAnchor}
        onClose={handleEraserSettingsClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <Box sx={{ p: 1 }}>
          <EraserSettings
            size={eraserTool.size}
            onSizeChange={handleEraserSizeChange}
            componentSize={compact ? "small" : "medium"}
          />
        </Box>
      </Popover>
    </>
  );
};

export default Toolbar;
