// ============================================================================
// AUTH SELECTORS
// ============================================================================

import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";

// Basic selectors
export const selectAuthState = (state: RootState) => state.auth;
export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;
export const selectCurrentUser = (state: RootState) => state.auth.currentUser;
export const selectAuthLoading = (state: RootState) => state.auth.isLoading;
export const selectAuthError = (state: RootState) => state.auth.error;

// Memoized selectors
export const selectCurrentUserId = createSelector(
  [selectCurrentUser],
  (user) => user?.id || null
);

export const selectCurrentUserName = createSelector(
  [selectCurrentUser],
  (user) => user?.name || ""
);

export const selectIsAuthLoading = createSelector(
  [selectAuthLoading],
  (isLoading) => isLoading
);

export const selectHasAuthError = createSelector(
  [selectAuthError],
  (error) => !!error
);

export const selectAuthStatus = createSelector(
  [selectIsAuthenticated, selectAuthLoading, selectAuthError],
  (isAuthenticated, isLoading, error) => ({
    isAuthenticated,
    isLoading,
    hasError: !!error,
    error,
  })
);

// User-related selectors
export const selectUserProjects = createSelector(
  [selectCurrentUserId, (state: RootState) => state.projects.projects],
  (userId, projects) => {
    if (!userId) return [];
    return projects.filter((project) => project.ownerId === userId);
  }
);

export const selectUserProjectsCount = createSelector(
  [selectUserProjects],
  (userProjects) => userProjects.length
);

export const selectCanCreateProject = createSelector(
  [selectIsAuthenticated, selectCurrentUser],
  (isAuthenticated, user) => isAuthenticated && !!user
);

export const selectCanAccessProject = createSelector(
  [
    selectCurrentUserId,
    (_: RootState, projectOwnerId: string) => projectOwnerId,
  ],
  (userId, projectOwnerId) => {
    if (!userId) return false;
    // In a real app, you might have more complex permission logic
    return userId === projectOwnerId;
  }
);

