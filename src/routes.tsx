import { Routes, Route, Navigate } from "react-router-dom";
import { AuthPage, ProtectedRoute } from "./components/auth";
import { Workspace, ProjectsPage } from "./pages";
import { useAuth } from "./hooks/useAuth";

export default function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/auth"
        element={
          isAuthenticated ? <Navigate to="/workspace" replace /> : <AuthPage />
        }
      />
      <Route
        path="/auth/login"
        element={
          isAuthenticated ? (
            <Navigate to="/workspace" replace />
          ) : (
            <AuthPage initialMode="login" />
          )
        }
      />
      <Route
        path="/auth/register"
        element={
          isAuthenticated ? (
            <Navigate to="/workspace" replace />
          ) : (
            <AuthPage initialMode="register" />
          )
        }
      />
      <Route
        path="/auth/reset"
        element={
          isAuthenticated ? (
            <Navigate to="/workspace" replace />
          ) : (
            <AuthPage initialMode="reset" />
          )
        }
      />

      {/* Protected Routes */}
      <Route
        path="/projects"
        element={
          <ProtectedRoute>
            <ProjectsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/workspace"
        element={
          <ProtectedRoute>
            <Workspace />
          </ProtectedRoute>
        }
      />

      {/* Default Route */}
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to="/projects" replace />
          ) : (
            <Navigate to="/auth/login" replace />
          )
        }
      />

      {/* Catch-all Route */}
      <Route
        path="*"
        element={
          <Navigate
            to={isAuthenticated ? "/projects" : "/auth/login"}
            replace
          />
        }
      />
    </Routes>
  );
}
