// ============================================================================
// NAVIGATION GUARD COMPONENT
// ============================================================================

import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

/**
 * Component that handles navigation logic based on authentication state
 */
const NavigationGuard: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Don't redirect while still loading
    if (isLoading) return;

    const isAuthRoute = location.pathname.startsWith("/auth");
    const isPublicRoute = [
      "/",
      "/auth",
      "/auth/login",
      "/auth/register",
      "/auth/reset",
    ].includes(location.pathname);

    // If user is authenticated and on auth pages, redirect to workspace
    if (isAuthenticated && isAuthRoute) {
      navigate("/workspace", { replace: true });
      return;
    }

    // If user is not authenticated and on protected routes, redirect to login
    if (!isAuthenticated && !isPublicRoute) {
      navigate("/auth/login", { replace: true });
      return;
    }

    // If user is not authenticated and on root, redirect to login
    if (!isAuthenticated && location.pathname === "/") {
      navigate("/auth/login", { replace: true });
      return;
    }

    // If user is authenticated and on root, redirect to workspace
    if (isAuthenticated && location.pathname === "/") {
      navigate("/workspace", { replace: true });
      return;
    }
  }, [isAuthenticated, isLoading, location.pathname, navigate]);

  return <>{children}</>;
};

export default NavigationGuard;

