// ============================================================================
// BRUSH SETTINGS COMPONENT
// ============================================================================

import { useState, useCallback } from "react";
import {
  Box,
  Paper,
  IconButton,
  Tooltip,
  Typography,
  Slider,
  Popover,
  Divider,
} from "@mui/material";
import { Remove as MinusIcon, Add as PlusIcon } from "@mui/icons-material";
import {
  MIN_BRUSH_SIZE,
  MAX_BRUSH_SIZE,
  BRUSH_SIZE_STEP,
} from "../../constants";

export interface BrushSettingsProps {
  strokeWidth: number;
  onStrokeWidthChange: (strokeWidth: number) => void;
  size?: "small" | "medium" | "large";
  className?: string;
}

const BrushSettings: React.FC<BrushSettingsProps> = ({
  strokeWidth,
  onStrokeWidthChange,
  size = "medium",
  className,
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const isOpen = Boolean(anchorEl);

  const handleClick = useCallback((event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const handleSliderChange = useCallback(
    (_event: Event, newValue: number | number[]) => {
      const value = typeof newValue === "number" ? newValue : newValue[0];
      onStrokeWidthChange(value);
    },
    [onStrokeWidthChange]
  );

  const handleDecrease = useCallback(() => {
    const newValue = Math.max(MIN_BRUSH_SIZE, strokeWidth - BRUSH_SIZE_STEP);
    onStrokeWidthChange(newValue);
  }, [strokeWidth, onStrokeWidthChange]);

  const handleIncrease = useCallback(() => {
    const newValue = Math.min(MAX_BRUSH_SIZE, strokeWidth + BRUSH_SIZE_STEP);
    onStrokeWidthChange(newValue);
  }, [strokeWidth, onStrokeWidthChange]);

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

  // Create brush preview circle
  const previewSize = Math.min(Math.max(strokeWidth * 2, 8), buttonSize - 8);

  return (
    <>
      <Tooltip title={`Brush Size: ${strokeWidth}px`}>
        <IconButton
          onClick={handleClick}
          className={className}
          sx={{
            width: buttonSize,
            height: buttonSize,
            border: "2px solid",
            borderColor: "divider",
            backgroundColor: "background.paper",
            "&:hover": {
              borderColor: "primary.main",
            },
          }}
        >
          <Box
            sx={{
              width: previewSize,
              height: previewSize,
              borderRadius: "50%",
              backgroundColor: "text.primary",
            }}
          />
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
        <Paper sx={{ p: 2, minWidth: 200 }}>
          <Typography variant="subtitle2" sx={{ mb: 2 }}>
            Brush Settings
          </Typography>

          {/* Brush Size Controls */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Size: {strokeWidth}px
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                onClick={handleDecrease}
                disabled={strokeWidth <= MIN_BRUSH_SIZE}
                size="small"
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <MinusIcon fontSize="small" />
              </IconButton>

              <Slider
                value={strokeWidth}
                onChange={handleSliderChange}
                min={MIN_BRUSH_SIZE}
                max={MAX_BRUSH_SIZE}
                step={BRUSH_SIZE_STEP}
                sx={{ flex: 1 }}
                valueLabelDisplay="auto"
              />

              <IconButton
                onClick={handleIncrease}
                disabled={strokeWidth >= MAX_BRUSH_SIZE}
                size="small"
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <PlusIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Brush Preview */}
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Preview
            </Typography>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: 60,
                backgroundColor: "grey.100",
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box
                sx={{
                  width: strokeWidth * 2,
                  height: strokeWidth * 2,
                  borderRadius: "50%",
                  backgroundColor: "text.primary",
                  maxWidth: 50,
                  maxHeight: 50,
                }}
              />
            </Box>
          </Box>

          {/* Quick Size Presets */}
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Quick Sizes
            </Typography>
            <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
              {[2, 5, 10, 20, 30].map((presetSize) => (
                <Tooltip key={presetSize} title={`${presetSize}px`}>
                  <IconButton
                    onClick={() => onStrokeWidthChange(presetSize)}
                    size="small"
                    sx={{
                      border: "1px solid",
                      borderColor:
                        strokeWidth === presetSize ? "primary.main" : "divider",
                      backgroundColor:
                        strokeWidth === presetSize
                          ? "primary.light"
                          : "transparent",
                      width: 32,
                      height: 32,
                    }}
                  >
                    <Box
                      sx={{
                        width: Math.min(presetSize, 16),
                        height: Math.min(presetSize, 16),
                        borderRadius: "50%",
                        backgroundColor:
                          strokeWidth === presetSize
                            ? "primary.main"
                            : "text.primary",
                      }}
                    />
                  </IconButton>
                </Tooltip>
              ))}
            </Box>
          </Box>
        </Paper>
      </Popover>
    </>
  );
};

export default BrushSettings;
