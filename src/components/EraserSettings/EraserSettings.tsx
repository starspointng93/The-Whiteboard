// ============================================================================
// ERASER SETTINGS COMPONENT
// ============================================================================

import { useCallback } from "react";
import { Box, Typography, Slider, IconButton, Tooltip } from "@mui/material";
import { Remove as MinusIcon, Add as PlusIcon } from "@mui/icons-material";
import {
  MIN_ERASER_SIZE,
  MAX_ERASER_SIZE,
  ERASER_SIZE_STEP,
} from "../../constants";

export interface EraserSettingsProps {
  size: number;
  onSizeChange: (size: number) => void;
  componentSize?: "small" | "medium";
}

const EraserSettings: React.FC<EraserSettingsProps> = ({
  size: eraserSize,
  onSizeChange,
  componentSize = "medium",
}) => {
  const handleSliderChange = useCallback(
    (_event: Event, value: number | number[]) => {
      const newSize = Array.isArray(value) ? value[0] : value;
      onSizeChange(newSize);
    },
    [onSizeChange]
  );

  const handleDecrease = useCallback(() => {
    const newSize = Math.max(MIN_ERASER_SIZE, eraserSize - ERASER_SIZE_STEP);
    onSizeChange(newSize);
  }, [eraserSize, onSizeChange]);

  const handleIncrease = useCallback(() => {
    const newSize = Math.min(MAX_ERASER_SIZE, eraserSize + ERASER_SIZE_STEP);
    onSizeChange(newSize);
  }, [eraserSize, onSizeChange]);

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 200 }}
    >
      <Typography variant="caption" sx={{ fontWeight: 600 }}>
        Eraser Settings
      </Typography>

      {/* Eraser Size */}
      <Box sx={{ px: 1 }}>
        <Typography variant="caption" gutterBottom>
          Size: {eraserSize}px
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Tooltip title="Decrease Size">
            <IconButton
              onClick={handleDecrease}
              disabled={eraserSize <= MIN_ERASER_SIZE}
              size={componentSize}
            >
              <MinusIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Slider
            value={eraserSize}
            onChange={handleSliderChange}
            min={MIN_ERASER_SIZE}
            max={MAX_ERASER_SIZE}
            step={ERASER_SIZE_STEP}
            size={componentSize}
            sx={{ flex: 1 }}
          />

          <Tooltip title="Increase Size">
            <IconButton
              onClick={handleIncrease}
              disabled={eraserSize >= MAX_ERASER_SIZE}
              size={componentSize}
            >
              <PlusIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Eraser Preview */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="caption">Preview:</Typography>
        <Box
          sx={{
            width: Math.min(eraserSize, 40),
            height: Math.min(eraserSize, 40),
            borderRadius: "50%",
            backgroundColor: "error.light",
            border: "2px solid",
            borderColor: "error.main",
            opacity: 0.7,
          }}
        />
      </Box>
    </Box>
  );
};

export default EraserSettings;
