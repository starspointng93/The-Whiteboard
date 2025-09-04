// ============================================================================
// TEXT SETTINGS COMPONENT
// ============================================================================

import { useState, useCallback } from "react";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
  ToggleButton,
  ToggleButtonGroup,
  IconButton,
  Tooltip,
  Popover,
} from "@mui/material";
import {
  FormatBold as BoldIcon,
  FormatItalic as ItalicIcon,
  FormatAlignLeft as AlignLeftIcon,
  FormatAlignCenter as AlignCenterIcon,
  FormatAlignRight as AlignRightIcon,
  Palette as ColorIcon,
} from "@mui/icons-material";
import { ColorPicker } from "../ColorPicker";
import type { ITextTool } from "../../types";

export interface TextSettingsProps {
  fontSize: number;
  fontFamily: string;
  color: string;
  fontWeight: ITextTool["fontWeight"];
  fontStyle: ITextTool["fontStyle"];
  textAlign: ITextTool["textAlign"];
  onFontSizeChange: (size: number) => void;
  onFontFamilyChange: (family: string) => void;
  onColorChange: (color: string) => void;
  onFontWeightChange: (weight: ITextTool["fontWeight"]) => void;
  onFontStyleChange: (style: ITextTool["fontStyle"]) => void;
  onTextAlignChange: (align: ITextTool["textAlign"]) => void;
  size?: "small" | "medium";
}

const TextSettings: React.FC<TextSettingsProps> = ({
  fontSize,
  fontFamily,
  color,
  fontWeight,
  fontStyle,
  textAlign,
  onFontSizeChange,
  onFontFamilyChange,
  onColorChange,
  onFontWeightChange,
  onFontStyleChange,
  onTextAlignChange,
  size = "medium",
}) => {
  const [colorPickerAnchor, setColorPickerAnchor] =
    useState<HTMLElement | null>(null);

  const handleColorPickerOpen = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      setColorPickerAnchor(event.currentTarget);
    },
    []
  );

  const handleColorPickerClose = useCallback(() => {
    setColorPickerAnchor(null);
  }, []);

  const handleFontSizeChange = useCallback(
    (_event: Event, value: number | number[]) => {
      onFontSizeChange(Array.isArray(value) ? value[0] : value);
    },
    [onFontSizeChange]
  );

  const isColorPickerOpen = Boolean(colorPickerAnchor);

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 200 }}
    >
      <Typography variant="caption" sx={{ fontWeight: 600 }}>
        Text Settings
      </Typography>

      {/* Font Size */}
      <Box sx={{ px: 1 }}>
        <Typography variant="caption" gutterBottom>
          Size: {fontSize}px
        </Typography>
        <Slider
          value={fontSize}
          onChange={handleFontSizeChange}
          min={8}
          max={72}
          step={1}
          size={size}
          sx={{ width: "100%" }}
        />
      </Box>

      {/* Font Family */}
      <FormControl size={size} fullWidth>
        <InputLabel>Font</InputLabel>
        <Select
          value={fontFamily}
          onChange={(e) => onFontFamilyChange(e.target.value)}
          label="Font"
        >
          <MenuItem value="Arial">Arial</MenuItem>
          <MenuItem value="Helvetica">Helvetica</MenuItem>
          <MenuItem value="Times New Roman">Times New Roman</MenuItem>
          <MenuItem value="Courier New">Courier New</MenuItem>
          <MenuItem value="Georgia">Georgia</MenuItem>
          <MenuItem value="Verdana">Verdana</MenuItem>
        </Select>
      </FormControl>

      {/* Text Color */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="caption">Color:</Typography>
        <Tooltip title="Text Color">
          <IconButton
            onClick={handleColorPickerOpen}
            size={size}
            sx={{
              width: 32,
              height: 32,
              backgroundColor: color,
              border: "2px solid",
              borderColor: "divider",
              "&:hover": {
                borderColor: "primary.main",
              },
            }}
          >
            <ColorIcon
              sx={{
                fontSize: 16,
                color: color === "#FFFFFF" ? "#000000" : "#FFFFFF",
              }}
            />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Font Weight and Style */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="caption">Style:</Typography>
        <ToggleButtonGroup
          size={size}
          exclusive
          value={fontWeight}
          onChange={(_e, value) => value && onFontWeightChange(value)}
        >
          <ToggleButton value="normal">
            <Tooltip title="Normal">
              <Typography variant="caption">N</Typography>
            </Tooltip>
          </ToggleButton>
          <ToggleButton value="bold">
            <Tooltip title="Bold">
              <BoldIcon fontSize="small" />
            </Tooltip>
          </ToggleButton>
        </ToggleButtonGroup>

        <ToggleButtonGroup
          size={size}
          exclusive
          value={fontStyle}
          onChange={(_e, value) => value && onFontStyleChange(value)}
        >
          <ToggleButton value="normal">
            <Tooltip title="Normal">
              <Typography variant="caption">N</Typography>
            </Tooltip>
          </ToggleButton>
          <ToggleButton value="italic">
            <Tooltip title="Italic">
              <ItalicIcon fontSize="small" />
            </Tooltip>
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Text Alignment */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="caption">Align:</Typography>
        <ToggleButtonGroup
          size={size}
          exclusive
          value={textAlign}
          onChange={(_e, value) => value && onTextAlignChange(value)}
        >
          <ToggleButton value="left">
            <Tooltip title="Align Left">
              <AlignLeftIcon fontSize="small" />
            </Tooltip>
          </ToggleButton>
          <ToggleButton value="center">
            <Tooltip title="Align Center">
              <AlignCenterIcon fontSize="small" />
            </Tooltip>
          </ToggleButton>
          <ToggleButton value="right">
            <Tooltip title="Align Right">
              <AlignRightIcon fontSize="small" />
            </Tooltip>
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Color Picker Popover */}
      <Popover
        open={isColorPickerOpen}
        anchorEl={colorPickerAnchor}
        onClose={handleColorPickerClose}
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
          <ColorPicker
            selectedColor={color}
            onColorChange={(color) => {
              onColorChange(color);
              handleColorPickerClose();
            }}
            size="small"
            showEyedropper={false}
          />
        </Box>
      </Popover>
    </Box>
  );
};

export default TextSettings;
