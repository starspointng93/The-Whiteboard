// ============================================================================
// DELETE PROJECT DIALOG COMPONENT
// ============================================================================

import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { removeProject } from "../../features/projects/reducer";
import { responsive } from "../../theme";
import type { IProject } from "../../types";

interface DeleteProjectDialogProps {
  open: boolean;
  project: IProject | null;
  onClose: () => void;
  onSuccess?: () => void;
}

const DeleteProjectDialog: React.FC<DeleteProjectDialogProps> = ({
  open,
  project,
  onClose,
  onSuccess,
}) => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async () => {
    if (!project) return;

    setIsLoading(true);

    try {
      dispatch(removeProject(project.id));

      handleClose();
      onSuccess?.();
    } catch (error) {
      console.error("Failed to delete project:", error);
      // TODO: Show error message to user
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (isLoading) return;
    onClose();
  };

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
      <DialogTitle sx={{ pb: 1 }}>
        <Typography variant="h5" component="div" fontWeight={600} color="error">
          Delete Project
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
          <Alert severity="warning" sx={{ mb: 2 }}>
            This action cannot be undone. All pages and content will be
            permanently deleted.
          </Alert>

          {project && (
            <>
              <Typography variant="body1">
                Are you sure you want to delete the project:
              </Typography>

              <Box
                sx={{
                  p: 2,
                  bgcolor: "grey.50",
                  borderRadius: 1,
                  border: "1px solid",
                  borderColor: "grey.200",
                }}
              >
                <Typography variant="h6" fontWeight={600}>
                  {project.title}
                </Typography>
                {project.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    {project.description}
                  </Typography>
                )}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  Contains {project.pages.length} page
                  {project.pages.length !== 1 ? "s" : ""}
                </Typography>
              </Box>

              <Typography variant="body2" color="text.secondary">
                Created on {new Date(project.createdAt).toLocaleDateString()}
              </Typography>
            </>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: responsive.spacing, pt: 1 }}>
        <Button onClick={handleClose} disabled={isLoading} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleDelete}
          variant="contained"
          color="error"
          disabled={isLoading}
          startIcon={isLoading ? <CircularProgress size={16} /> : undefined}
        >
          {isLoading ? "Deleting..." : "Delete Project"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteProjectDialog;
