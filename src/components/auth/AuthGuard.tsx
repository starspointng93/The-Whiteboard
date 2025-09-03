// ============================================================================
// AUTH GUARD COMPONENT
// ============================================================================

import { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useAuth } from "../../hooks/useAuth";
import AuthPage from "./AuthPage";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  fallback?: React.ReactNode;
}

/**
 * Component that guards the entire app and initializes authentication
 */
const AuthGuard: React.FC<AuthGuardProps> = ({
  children,
  requireAuth = false,
  fallback,
}) => {
  const { isAuthenticated, isLoading, initialize } = useAuth();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      await initialize();
      setIsInitialized(true);
    };

    initAuth();
  }, [initialize]);

  // Show loading while initializing
  if (!isInitialized || isLoading) {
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
        <CircularProgress size={50} />
        <Typography variant="h6" color="text.secondary">
          Initializing Whiteboard...
        </Typography>
      </Box>
    );
  }

  // If auth is required but user is not authenticated
  if (requireAuth && !isAuthenticated) {
    return <>{fallback || <AuthPage />}</>;
  }

  return <>{children}</>;
};

export default AuthGuard;
