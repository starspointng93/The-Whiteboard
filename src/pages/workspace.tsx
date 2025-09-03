import { Box, Typography, Paper, Alert } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import AppLayout from "../components/layout/AppLayout";
import { responsive } from "../theme";

export default function Workspace() {
  const currentProject = useSelector(
    (state: RootState) => state.projects.currentProject
  );

  return (
    <AppLayout
      title={
        currentProject
          ? `Whiteboard - ${currentProject.title}`
          : "Whiteboard - Workspace"
      }
    >
      <Box
        sx={{
          p: responsive.workspace.padding,
          height: "100%",
          width: "100%",
        }}
      >
        {currentProject ? (
          <Paper
            elevation={2}
            sx={{
              p: responsive.authForm.padding,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: responsive.spacing,
            }}
          >
            <Typography
              variant="h4"
              gutterBottom
              sx={{
                fontWeight: 600,
                color: "primary.main",
                textAlign: "center",
              }}
            >
              {currentProject.title}
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              align="center"
              sx={{ mb: 2 }}
            >
              {currentProject.pages.length} page
              {currentProject.pages.length !== 1 ? "s" : ""} in this project
            </Typography>
            {currentProject.description && (
              <Typography
                variant="body1"
                color="text.secondary"
                align="center"
                sx={{ mb: 2, fontStyle: "italic" }}
              >
                "{currentProject.description}"
              </Typography>
            )}
            <Typography
              variant="body1"
              color="text.secondary"
              align="center"
              sx={{
                maxWidth: responsive.container.sm,
                lineHeight: 1.6,
              }}
            >
              Canvas editor, page navigation, and drawing tools will be
              implemented here.
              <br />
              You'll be able to switch between pages and edit each page
              individually.
            </Typography>
          </Paper>
        ) : (
          <Paper
            elevation={2}
            sx={{
              p: responsive.authForm.padding,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: responsive.spacing,
            }}
          >
            <Alert
              severity="info"
              sx={{ mb: 3, maxWidth: responsive.container.sm }}
            >
              No project is currently open. Please select a project from the
              Projects dashboard to start editing.
            </Alert>
            <Typography
              variant="h5"
              gutterBottom
              sx={{
                fontWeight: 600,
                color: "primary.main",
                textAlign: "center",
              }}
            >
              Welcome to the Workspace
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              align="center"
              sx={{
                maxWidth: responsive.container.sm,
                lineHeight: 1.6,
              }}
            >
              This is where you'll edit your whiteboard projects. Each project
              can contain multiple pages, and you'll be able to switch between
              them, add new pages, and use drawing tools on each page.
            </Typography>
          </Paper>
        )}
      </Box>
    </AppLayout>
  );
}
