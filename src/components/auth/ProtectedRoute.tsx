// ============================================================================
// PROTECTED ROUTE COMPONENT
// ============================================================================

import { useEffect } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useAuth } from "../../hooks/useAuth";
import AuthPage from "./AuthPage";

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Component that protects routes requiring authentication
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  fallback,
}) => {
  const { isAuthenticated, isLoading, initialize } = useAuth();

  useEffect(() => {
    // Initialize auth state on mount
    initialize();
  }, [initialize]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          gap: 2,
        }}
      >
        <CircularProgress size={40} />
        <Typography variant="body1" color="text.secondary">
          Loading...
        </Typography>
      </Box>
    );
  }

  // Show fallback or auth page if not authenticated
  if (!isAuthenticated) {
    return <>{fallback || <AuthPage />}</>;
  }

  // Render protected content
  return <>{children}</>;
};

export default ProtectedRoute;
