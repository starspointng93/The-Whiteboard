// ============================================================================
// EDIT PROJECT MODAL COMPONENT
// ============================================================================

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { updateProject } from "../../features/projects/reducer";
import { responsive } from "../../theme";
import type { IProject } from "../../types";

interface EditProjectModalProps {
  open: boolean;
  project: IProject | null;
  onClose: () => void;
  onSuccess?: () => void;
}

interface FormData {
  title: string;
  description: string;
}

const EditProjectModal: React.FC<EditProjectModalProps> = ({
  open,
  project,
  onClose,
  onSuccess,
}) => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  // Initialize form data when project changes
  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        description: project.description || "",
      });
      setErrors({});
    }
  }, [project]);

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Project title is required";
    } else if (formData.title.length > 100) {
      newErrors.title = "Title must be 100 characters or less";
    }

    if (formData.description.length > 500) {
      newErrors.description = "Description must be 500 characters or less";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange =
    (field: keyof FormData) => (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      setFormData((prev) => ({ ...prev, [field]: value }));

      // Clear error when user starts typing
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!project || !validateForm()) return;

    setIsLoading(true);

    try {
      // Check if anything actually changed
      const hasChanges =
        formData.title.trim() !== project.title ||
        formData.description.trim() !== (project.description || "");

      if (!hasChanges) {
        handleClose();
        return;
      }

      dispatch(
        updateProject({
          id: project.id,
          title: formData.title.trim(),
          description: formData.description.trim(),
          updatedAt: Date.now(),
        })
      );

      handleClose();
      onSuccess?.();
    } catch (error) {
      console.error("Failed to update project:", error);
      // TODO: Show error message to user
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (isLoading) return;

    setFormData({ title: "", description: "" });
    setErrors({});
    onClose();
  };

  const hasChanges =
    project &&
    (formData.title.trim() !== project.title ||
      formData.description.trim() !== (project.description || ""));

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h5" component="div" fontWeight={600}>
            Edit Project
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Update your project details
          </Typography>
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
              label="Project Title"
              value={formData.title}
              onChange={handleInputChange("title")}
              error={!!errors.title}
              helperText={
                errors.title || `${formData.title.length}/100 characters`
              }
              fullWidth
              autoFocus
              disabled={isLoading}
              inputProps={{ maxLength: 100 }}
            />

            <TextField
              label="Description (Optional)"
              value={formData.description}
              onChange={handleInputChange("description")}
              error={!!errors.description}
              helperText={
                errors.description ||
                `${formData.description.length}/500 characters`
              }
              fullWidth
              multiline
              rows={3}
              disabled={isLoading}
              inputProps={{ maxLength: 500 }}
            />

            {project && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Project contains {project.pages.length} page
                  {project.pages.length !== 1 ? "s" : ""}
                </Typography>
              </Box>
            )}
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: responsive.spacing, pt: 1 }}>
          <Button onClick={handleClose} disabled={isLoading} color="inherit">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading || !hasChanges}
            startIcon={isLoading ? <CircularProgress size={16} /> : undefined}
          >
            {isLoading ? "Updating..." : "Update Project"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default EditProjectModal;
