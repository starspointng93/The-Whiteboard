// ============================================================================
// CREATE PROJECT MODAL COMPONENT
// ============================================================================

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";
import { useState } from "react";
import { responsive } from "../../theme";

interface CreateProjectModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (data: { title: string; description?: string }) => void;
  isLoading?: boolean;
}

const CreateProjectModal: React.FC<CreateProjectModalProps> = ({
  open,
  onClose,
  onCreate,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange =
    (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      // Clear error when user starts typing
      if (errors[field]) {
        setErrors((prev) => ({
          ...prev,
          [field]: "",
        }));
      }
    };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Project title is required";
    } else if (formData.title.trim().length < 2) {
      newErrors.title = "Project title must be at least 2 characters";
    } else if (formData.title.trim().length > 100) {
      newErrors.title = "Project title must be less than 100 characters";
    }

    if (formData.description && formData.description.length > 500) {
      newErrors.description = "Description must be less than 500 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    onCreate({
      title: formData.title.trim(),
      description: formData.description.trim() || undefined,
    });
  };

  const handleClose = () => {
    if (!isLoading) {
      setFormData({ title: "", description: "" });
      setErrors({});
      onClose();
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" && event.ctrlKey) {
      handleSubmit();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pb: 1,
        }}
      >
        <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
          Create New Project
        </Typography>
        <IconButton
          onClick={handleClose}
          disabled={isLoading}
          size="small"
          sx={{ ml: 1 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: responsive.spacing,
          }}
        >
          <TextField
            autoFocus
            fullWidth
            label="Project Title"
            placeholder="Enter project title..."
            value={formData.title}
            onChange={handleInputChange("title")}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
            error={!!errors.title}
            helperText={errors.title || "Give your project a descriptive name"}
            inputProps={{ maxLength: 100 }}
          />

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description (Optional)"
            placeholder="Describe what this project is about..."
            value={formData.description}
            onChange={handleInputChange("description")}
            disabled={isLoading}
            error={!!errors.description}
            helperText={
              errors.description ||
              `${formData.description.length}/500 characters`
            }
            inputProps={{ maxLength: 500 }}
          />

          <Box sx={{ mt: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Your project will start with one blank page. You can add more
              pages within the workspace editor.
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: responsive.spacing, pt: 1 }}>
        <Button onClick={handleClose} disabled={isLoading} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isLoading || !formData.title.trim()}
          sx={{ minWidth: 100 }}
        >
          {isLoading ? "Creating..." : "Create Project"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateProjectModal;
