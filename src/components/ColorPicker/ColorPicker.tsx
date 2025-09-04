// ============================================================================
// COLOR PICKER COMPONENT
// ============================================================================

import { useState, useCallback } from "react";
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
} from "@mui/icons-material";
import { COLOR_PALETTE } from "../../constants";

export interface ColorPickerProps {
  selectedColor: string;
  onColorChange: (color: string) => void;
  onEyedropperActivate?: () => void;
  size?: "small" | "medium" | "large";
  showEyedropper?: boolean;
  className?: string;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  selectedColor,
  onColorChange,
  onEyedropperActivate,
  size = "medium",
  showEyedropper = true,
  className,
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [customColor, setCustomColor] = useState(selectedColor);

  const isOpen = Boolean(anchorEl);

  const handleClick = useCallback((event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const handleColorSelect = useCallback(
    (color: string) => {
      onColorChange(color);
      setCustomColor(color);
      handleClose();
    },
    [onColorChange, handleClose]
  );

  const handleCustomColorChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const color = event.target.value;
      setCustomColor(color);
      onColorChange(color);
    },
    [onColorChange]
  );

  const handleEyedropper = useCallback(() => {
    if (onEyedropperActivate) {
      onEyedropperActivate();
    }
    handleClose();
  }, [onEyedropperActivate, handleClose]);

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
      <Tooltip title="Select Color">
        <IconButton
          onClick={handleClick}
          className={className}
          sx={{
            width: buttonSize,
            height: buttonSize,
            border: "2px solid",
            borderColor: "divider",
            backgroundColor: selectedColor,
            "&:hover": {
              borderColor: "primary.main",
            },
          }}
        >
          <PaletteIcon
            sx={{
              color: selectedColor === "#FFFFFF" ? "#000000" : "#FFFFFF",
              fontSize: size === "small" ? 16 : size === "large" ? 24 : 20,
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
        <Paper sx={{ p: 2, maxWidth: 280 }}>
          <Typography variant="subtitle2" sx={{ mb: 2 }}>
            Select Color
          </Typography>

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
                    ...(selectedColor === color && {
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
