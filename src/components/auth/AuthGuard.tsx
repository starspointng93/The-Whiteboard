// ============================================================================
// AUTH GUARD COMPONENT
// ============================================================================

import { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useAuth } from "../../hooks/useAuth";

interface AuthGuardProps {
  children: React.ReactNode;
}

/**
 * Component that initializes authentication for the entire app
 * This should wrap the entire app and handle auth initialization only
 */
const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const { isLoading, initialize } = useAuth();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      await initialize();
      setIsInitialized(true);
    };

    initAuth();
  }, []);

  // Show loading while initializing authentication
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

  // Once initialized, render the app
  return <>{children}</>;
};

export default AuthGuard;
