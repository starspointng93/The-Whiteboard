// ============================================================================
// WORKSPACE EDITOR COMPONENT
// ============================================================================

import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Tooltip,
  Fab,
} from "@mui/material";
import {
  ViewModule as PagesIcon,
  Fullscreen as FullscreenIcon,
} from "@mui/icons-material";
import { useCurrentProject, usePageNavigation } from "../../hooks";
import { responsive } from "../../theme";
import PageNavigation from "./PageNavigation";
import PageManager from "./PageManager";

const WorkspaceEditor: React.FC = () => {
  const { currentProject, hasProject } = useCurrentProject();
  const { currentPage } = usePageNavigation();
  const [pageManagerOpen, setPageManagerOpen] = useState(false);

  const handleTogglePageManager = () => {
    setPageManagerOpen(!pageManagerOpen);
  };

  if (!hasProject || !currentProject) {
    return (
      <Box
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: responsive.spacing,
        }}
      >
        <Paper
          elevation={1}
          sx={{
            p: responsive.authForm.padding,
            textAlign: "center",
            maxWidth: responsive.container.sm,
          }}
        >
          <Typography variant="h5" gutterBottom color="text.secondary">
            No Project Open
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Please select a project from the Projects dashboard to start
            editing.
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "grey.50",
      }}
    >
      {/* Page Navigation Bar */}
      <PageNavigation />

      {/* Main Editor Area */}
      <Box
        sx={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Canvas Area */}
        <Paper
          elevation={2}
          sx={{
            height: "100%",
            m: responsive.spacing,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            bgcolor: "background.paper",
          }}
        >
          {currentPage ? (
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h4" gutterBottom fontWeight={600}>
                {currentPage.title}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Canvas editor will be implemented here
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Page ID: {currentPage.id}
                <br />
                Elements: {currentPage.elements.length}
                <br />
                Background: {currentPage.background}
              </Typography>
            </Box>
          ) : (
            <Typography variant="h6" color="text.secondary">
              No page selected
            </Typography>
          )}

          {/* Editor Controls */}
          <Box
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              display: "flex",
              gap: 1,
            }}
          >
            <Tooltip title="Toggle Pages Panel">
              <IconButton
                onClick={handleTogglePageManager}
                sx={{
                  bgcolor: "background.paper",
                  boxShadow: 1,
                  "&:hover": { boxShadow: 2 },
                }}
              >
                <PagesIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Fullscreen Mode">
              <IconButton
                sx={{
                  bgcolor: "background.paper",
                  boxShadow: 1,
                  "&:hover": { boxShadow: 2 },
                }}
              >
                <FullscreenIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Paper>

        {/* Floating Page Manager Toggle (Mobile) */}
        <Fab
          color="primary"
          size="medium"
          onClick={handleTogglePageManager}
          sx={{
            position: "absolute",
            bottom: 24,
            left: 24,
            display: { xs: "flex", md: "none" },
          }}
        >
          <PagesIcon />
        </Fab>
      </Box>

      {/* Page Manager Drawer */}
      <PageManager
        open={pageManagerOpen}
        onClose={() => setPageManagerOpen(false)}
      />
    </Box>
  );
};

export default WorkspaceEditor;
