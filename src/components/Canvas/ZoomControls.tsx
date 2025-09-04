// ============================================================================
// ZOOM CONTROLS COMPONENT
// ============================================================================

import { Box, IconButton, Typography, Tooltip, Slider } from "@mui/material";
import {
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  CenterFocusStrong as FitIcon,
  Fullscreen as ActualSizeIcon,
} from "@mui/icons-material";
import { useCanvas } from "../../hooks";
import { MIN_ZOOM, MAX_ZOOM } from "../../constants";

export interface ZoomControlsProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  orientation?: "horizontal" | "vertical";
  showSlider?: boolean;
  compact?: boolean;
}

const ZoomControls: React.FC<ZoomControlsProps> = ({
  position = "bottom-right",
  orientation = "horizontal",
  showSlider = true,
  compact = false,
}) => {
  const { zoom, zoomIn, zoomOut, zoomToFit, zoomToActualSize, setZoomLevel } =
    useCanvas();

  const handleSliderChange = (_event: Event, newValue: number | number[]) => {
    if (typeof newValue === "number") {
      setZoomLevel(newValue);
    }
  };

  const zoomPercentage = Math.round(zoom * 100);

  const getPositionStyles = () => {
    const baseStyles = {
      position: "absolute" as const,
      zIndex: 1000,
    };

    switch (position) {
      case "top-left":
        return { ...baseStyles, top: 16, left: 16 };
      case "top-right":
        return { ...baseStyles, top: 16, right: 16 };
      case "bottom-left":
        return { ...baseStyles, bottom: 16, left: 16 };
      case "bottom-right":
      default:
        return { ...baseStyles, bottom: 16, right: 16 };
    }
  };

  const isVertical = orientation === "vertical";

  return (
    <Box
      sx={{
        ...getPositionStyles(),
        display: "flex",
        flexDirection: isVertical ? "column" : "row",
        alignItems: "center",
        gap: compact ? 0.5 : 1,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(8px)",
        borderRadius: 2,
        padding: compact ? 1 : 1.5,
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        border: "1px solid rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* Zoom Out Button */}
      <Tooltip title="Zoom Out (Ctrl + -)">
        <span>
          <IconButton
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            size={compact ? "small" : "medium"}
            sx={{
              "&:disabled": {
                opacity: 0.5,
              },
            }}
          >
            <ZoomOutIcon fontSize={compact ? "small" : "medium"} />
          </IconButton>
        </span>
      </Tooltip>

      {/* Zoom Slider */}
      {showSlider && !compact && (
        <Box
          sx={{
            width: isVertical ? 24 : 100,
            height: isVertical ? 100 : 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Slider
            value={zoom}
            min={MIN_ZOOM}
            max={MAX_ZOOM}
            step={0.1}
            onChange={handleSliderChange}
            orientation={isVertical ? "vertical" : "horizontal"}
            size="small"
            sx={{
              color: "primary.main",
              "& .MuiSlider-thumb": {
                width: 16,
                height: 16,
              },
              "& .MuiSlider-track": {
                border: "none",
              },
            }}
          />
        </Box>
      )}

      {/* Zoom Percentage Display */}
      <Typography
        variant="body2"
        sx={{
          minWidth: compact ? 40 : 50,
          textAlign: "center",
          fontWeight: 500,
          fontSize: compact ? "0.75rem" : "0.875rem",
          fontFamily: "monospace",
          color: "text.primary",
        }}
      >
        {zoomPercentage}%
      </Typography>

      {/* Zoom In Button */}
      <Tooltip title="Zoom In (Ctrl + +)">
        <span>
          <IconButton
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            size={compact ? "small" : "medium"}
            sx={{
              "&:disabled": {
                opacity: 0.5,
              },
            }}
          >
            <ZoomInIcon fontSize={compact ? "small" : "medium"} />
          </IconButton>
        </span>
      </Tooltip>

      {/* Divider */}
      {!compact && (
        <Box
          sx={{
            width: isVertical ? "100%" : 1,
            height: isVertical ? 1 : 24,
            backgroundColor: "divider",
            mx: isVertical ? 0 : 1,
            my: isVertical ? 1 : 0,
          }}
        />
      )}

      {/* Fit to Screen Button */}
      <Tooltip title="Fit to Screen (Ctrl + 0)">
        <IconButton onClick={zoomToFit} size={compact ? "small" : "medium"}>
          <FitIcon fontSize={compact ? "small" : "medium"} />
        </IconButton>
      </Tooltip>

      {/* Actual Size Button */}
      {!compact && (
        <Tooltip title="Actual Size (Ctrl + 1)">
          <IconButton
            onClick={zoomToActualSize}
            size={compact ? "small" : "medium"}
          >
            <ActualSizeIcon fontSize={compact ? "small" : "medium"} />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
};

export default ZoomControls;
