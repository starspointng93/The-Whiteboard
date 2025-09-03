import { Box, Typography, Paper } from "@mui/material";
import AppLayout from "../components/layout/AppLayout";
import { responsive } from "../theme";

export default function Workspace() {
  return (
    <AppLayout title="Whiteboard - Workspace">
      <Box
        sx={{
          p: responsive.workspace.padding,
          height: "100%",
          width: "100%",
        }}
      >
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
            Welcome to Your Workspace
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
            Your collaborative whiteboard workspace will be here.
            <br />
            Canvas, tools, and project management features coming soon!
          </Typography>
        </Paper>
      </Box>
    </AppLayout>
  );
}
