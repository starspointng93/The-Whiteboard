// ============================================================================
// COLOR PICKER COMPONENT
// ============================================================================

import { useState, useCallback, useEffect } from "react";
import {
  Box,
  Paper,
  IconButton,
  Tooltip,
  TextField,
  Typography,
  Grid,
  Popover,
} from "@mui/material";
import {
  Palette as PaletteIcon,
  Colorize as EyedropperIcon,
  FormatColorFill as FillIcon,
  BorderColor as StrokeIcon,
} from "@mui/icons-material";
import { COLOR_PALETTE } from "../../constants";

export type ColorPickerMode = "brush" | "shape-fill" | "shape-stroke";

export interface ColorPickerProps {
  selectedColor: string;
  onColorChange: (color: string) => void;
  onEyedropperActivate?: () => void;
  mode?: ColorPickerMode;
  // Additional colors for shape mode
  shapeFillColor?: string;
  shapeStrokeColor?: string;
  onShapeFillChange?: (color: string) => void;
  onShapeStrokeChange?: (color: string) => void;
  size?: "small" | "medium" | "large";
  showEyedropper?: boolean;
  className?: string;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  selectedColor,
  onColorChange,
  onEyedropperActivate,
  mode = "brush",
  shapeFillColor,
  shapeStrokeColor,
  onShapeFillChange,
  onShapeStrokeChange,
  size = "medium",
  showEyedropper = true,
  className,
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [customColor, setCustomColor] = useState(selectedColor);
  const [activeShapeColorType, setActiveShapeColorType] = useState<
    "fill" | "stroke"
  >("fill");

  const isOpen = Boolean(anchorEl);
  const isShapeMode = mode === "shape-fill" || mode === "shape-stroke";

  // Determine current color based on mode
  const currentColor = isShapeMode
    ? (activeShapeColorType === "fill" ? shapeFillColor : shapeStrokeColor) ||
      selectedColor
    : selectedColor;

  // Update custom color when current color changes
  useEffect(() => {
    setCustomColor(currentColor);
  }, [currentColor]);

  const handleClick = useCallback((event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const handleColorSelect = useCallback(
    (color: string) => {
      if (isShapeMode) {
        if (activeShapeColorType === "fill" && onShapeFillChange) {
          onShapeFillChange(color);
        } else if (activeShapeColorType === "stroke" && onShapeStrokeChange) {
          onShapeStrokeChange(color);
        }
      } else {
        onColorChange(color);
      }
      setCustomColor(color);
      handleClose();
    },
    [
      isShapeMode,
      activeShapeColorType,
      onShapeFillChange,
      onShapeStrokeChange,
      onColorChange,
      handleClose,
    ]
  );

  const handleCustomColorChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const color = event.target.value;
      setCustomColor(color);

      if (isShapeMode) {
        if (activeShapeColorType === "fill" && onShapeFillChange) {
          onShapeFillChange(color);
        } else if (activeShapeColorType === "stroke" && onShapeStrokeChange) {
          onShapeStrokeChange(color);
        }
      } else {
        onColorChange(color);
      }
    },
    [
      isShapeMode,
      activeShapeColorType,
      onShapeFillChange,
      onShapeStrokeChange,
      onColorChange,
    ]
  );

  const handleEyedropper = useCallback(() => {
    if (onEyedropperActivate) {
      onEyedropperActivate();
    }
    handleClose();
  }, [onEyedropperActivate, handleClose]);

  const handleShapeColorTypeToggle = useCallback(() => {
    setActiveShapeColorType((prev) => (prev === "fill" ? "stroke" : "fill"));
  }, []);

  const getButtonSize = () => {
    switch (size) {
      case "small":
        return 32;
      case "large":
        return 48;
      default:
        return 40;
    }
  };

  const buttonSize = getButtonSize();

  return (
    <>
      <Tooltip title={isShapeMode ? "Shape Colors" : "Brush Color"}>
        <IconButton
          onClick={handleClick}
          className={className}
          sx={{
            width: buttonSize,
            height: buttonSize,
            border: "2px solid",
            borderColor: "divider",
            backgroundColor: isShapeMode ? "background.paper" : selectedColor,
            position: "relative",
            "&:hover": {
              borderColor: "primary.main",
            },
          }}
        >
          {isShapeMode ? (
            <>
              {/* Fill color indicator (background) */}
              <Box
                sx={{
                  position: "absolute",
                  top: 4,
                  left: 4,
                  right: 4,
                  bottom: 4,
                  backgroundColor:
                    shapeFillColor === "transparent"
                      ? "transparent"
                      : shapeFillColor,
                  border:
                    shapeFillColor === "transparent"
                      ? "1px dashed rgba(0,0,0,0.3)"
                      : "none",
                  borderRadius: "4px",
                }}
              />
              {/* Stroke color indicator (border) */}
              <Box
                sx={{
                  position: "absolute",
                  top: 2,
                  left: 2,
                  right: 2,
                  bottom: 2,
                  border: `2px solid ${shapeStrokeColor}`,
                  borderRadius: "6px",
                  pointerEvents: "none",
                }}
              />
              {/* Icon overlay */}
              <PaletteIcon
                sx={{
                  position: "relative",
                  zIndex: 1,
                  color: "rgba(255, 255, 255, 0.9)",
                  filter: "drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.8))",
                  fontSize: size === "small" ? 16 : size === "large" ? 24 : 20,
                }}
              />
            </>
          ) : (
            <PaletteIcon
              sx={{
                color: selectedColor === "#FFFFFF" ? "#000000" : "#FFFFFF",
                fontSize: size === "small" ? 16 : size === "large" ? 24 : 20,
              }}
            />
          )}
        </IconButton>
      </Tooltip>

      <Popover
        open={isOpen}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <Paper sx={{ p: 2, maxWidth: 280 }}>
          <Typography variant="subtitle2" sx={{ mb: 2 }}>
            {isShapeMode ? "Shape Colors" : "Brush Color"}
          </Typography>

          {/* Shape Mode Toggle */}
          {isShapeMode && (
            <Box sx={{ mb: 2 }}>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
              >
                <IconButton
                  onClick={handleShapeColorTypeToggle}
                  size="small"
                  sx={{
                    border: "1px solid",
                    borderColor:
                      activeShapeColorType === "fill"
                        ? "primary.main"
                        : "divider",
                    backgroundColor:
                      activeShapeColorType === "fill"
                        ? "primary.light"
                        : "transparent",
                  }}
                >
                  <FillIcon fontSize="small" />
                </IconButton>
                <Typography variant="body2">Fill</Typography>

                <IconButton
                  onClick={handleShapeColorTypeToggle}
                  size="small"
                  sx={{
                    border: "1px solid",
                    borderColor:
                      activeShapeColorType === "stroke"
                        ? "primary.main"
                        : "divider",
                    backgroundColor:
                      activeShapeColorType === "stroke"
                        ? "primary.light"
                        : "transparent",
                  }}
                >
                  <StrokeIcon fontSize="small" />
                </IconButton>
                <Typography variant="body2">Stroke</Typography>
              </Box>

              {/* Transparent option for fill */}
              {activeShapeColorType === "fill" && (
                <Box sx={{ mb: 1 }}>
                  <IconButton
                    onClick={() => handleColorSelect("transparent")}
                    size="small"
                    sx={{
                      border: "1px solid",
                      borderColor:
                        shapeFillColor === "transparent"
                          ? "primary.main"
                          : "divider",
                      backgroundColor:
                        shapeFillColor === "transparent"
                          ? "primary.light"
                          : "transparent",
                      width: 32,
                      height: 32,
                    }}
                  >
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        border: "1px dashed rgba(0,0,0,0.5)",
                        borderRadius: "2px",
                      }}
                    />
                  </IconButton>
                  <Typography variant="caption" sx={{ ml: 1 }}>
                    No Fill
                  </Typography>
                </Box>
              )}
            </Box>
          )}

          {/* Color Palette Grid */}
          <Grid container spacing={0.5} sx={{ mb: 2 }}>
            {COLOR_PALETTE.map((color) => (
              <Grid key={color}>
                <IconButton
                  onClick={() => handleColorSelect(color)}
                  sx={{
                    width: 28,
                    height: 28,
                    backgroundColor: color,
                    border: "1px solid",
                    borderColor:
                      color === "#FFFFFF" ? "divider" : "transparent",
                    borderRadius: 1,
                    "&:hover": {
                      borderColor: "primary.main",
                      borderWidth: 2,
                    },
                    ...(currentColor === color && {
                      borderColor: "primary.main",
                      borderWidth: 2,
                    }),
                  }}
                />
              </Grid>
            ))}
          </Grid>

          {/* Custom Color Input */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <TextField
              type="color"
              value={customColor}
              onChange={handleCustomColorChange}
              size="small"
              sx={{
                width: 60,
                "& input": {
                  padding: 0,
                  border: "none",
                  cursor: "pointer",
                },
              }}
            />
            <TextField
              value={customColor}
              onChange={(e) => setCustomColor(e.target.value)}
              onBlur={() => onColorChange(customColor)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onColorChange(customColor);
                  handleClose();
                }
              }}
              size="small"
              placeholder="#000000"
              sx={{ flex: 1 }}
            />
          </Box>

          {/* Eyedropper Tool */}
          {showEyedropper && (
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Tooltip title="Eyedropper Tool - Click to sample colors">
                <IconButton
                  onClick={handleEyedropper}
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    "&:hover": {
                      borderColor: "primary.main",
                      backgroundColor: "action.hover",
                    },
                  }}
                >
                  <EyedropperIcon />
                </IconButton>
              </Tooltip>
            </Box>
          )}
        </Paper>
      </Popover>
    </>
  );
};

export default ColorPicker;
