import { Box, Typography, Paper } from "@mui/material";
import AppLayout from "../components/layout/AppLayout";

export default function Workspace() {
  return (
    <AppLayout title="Whiteboard - Workspace">
      <Box sx={{ p: 3, height: "100%" }}>
        <Paper
          elevation={2}
          sx={{
            p: 4,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <Typography variant="h4" gutterBottom>
            Welcome to Your Workspace
          </Typography>
          <Typography variant="body1" color="text.secondary" align="center">
            Your collaborative whiteboard workspace will be here.
            <br />
            Canvas, tools, and project management features coming soon!
          </Typography>
        </Paper>
      </Box>
    </AppLayout>
  );
}
