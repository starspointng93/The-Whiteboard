// ============================================================================
// AUTHENTICATION HOOK
// ============================================================================

import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../app/store";
import {
  loginUser,
  registerUser,
  logoutUser,
  validateSession,
  resetPassword,
  updateUserProfile,
  initializeAuth,
  clearError,
} from "../features/auth";
import {
  selectIsAuthenticated,
  selectCurrentUser,
  selectAuthLoading,
  selectAuthError,
  selectAuthStatus,
  selectCurrentUserId,
  selectCurrentUserName,
} from "../features/auth/selectors";
import type {
  ILoginCredentials,
  IRegisterData,
} from "../services/auth/mockAuthService";
import type { IUser } from "../types";

/**
 * Custom hook for authentication operations
 */
export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();

  // Selectors
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const currentUser = useSelector(selectCurrentUser);
  const isLoading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  const authStatus = useSelector(selectAuthStatus);
  const currentUserId = useSelector(selectCurrentUserId);
  const currentUserName = useSelector(selectCurrentUserName);

  // Actions
  const login = useCallback(
    async (credentials: ILoginCredentials) => {
      const result = await dispatch(loginUser(credentials));
      return loginUser.fulfilled.match(result);
    },
    [dispatch]
  );

  const register = useCallback(
    async (userData: IRegisterData) => {
      const result = await dispatch(registerUser(userData));
      return registerUser.fulfilled.match(result);
    },
    [dispatch]
  );

  const logout = useCallback(async () => {
    const result = await dispatch(logoutUser());
    return logoutUser.fulfilled.match(result);
  }, [dispatch]);

  const validateCurrentSession = useCallback(async () => {
    const result = await dispatch(validateSession());
    return validateSession.fulfilled.match(result);
  }, [dispatch]);

  const resetUserPassword = useCallback(
    async (email: string) => {
      const result = await dispatch(resetPassword(email));
      return resetPassword.fulfilled.match(result);
    },
    [dispatch]
  );

  const updateProfile = useCallback(
    async (updates: Partial<IUser>) => {
      const result = await dispatch(updateUserProfile(updates));
      return updateUserProfile.fulfilled.match(result);
    },
    [dispatch]
  );

  const initialize = useCallback(async () => {
    const result = await dispatch(initializeAuth());
    return initializeAuth.fulfilled.match(result);
  }, [dispatch]);

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Utility functions
  const canAccessProject = useCallback(
    (projectOwnerId: string) => {
      return isAuthenticated && currentUserId === projectOwnerId;
    },
    [isAuthenticated, currentUserId]
  );

  const requireAuth = useCallback(() => {
    if (!isAuthenticated) {
      throw new Error("Authentication required");
    }
    return currentUser!;
  }, [isAuthenticated, currentUser]);

  return {
    // State
    isAuthenticated,
    currentUser,
    isLoading,
    error,
    authStatus,
    currentUserId,
    currentUserName,

    // Actions
    login,
    register,
    logout,
    validateCurrentSession,
    resetUserPassword,
    updateProfile,
    initialize,
    clearAuthError,

    // Utilities
    canAccessProject,
    requireAuth,
  };
};
