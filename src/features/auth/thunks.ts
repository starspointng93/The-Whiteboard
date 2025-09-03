// ============================================================================
// AUTH ASYNC THUNKS
// ============================================================================

import { createAsyncThunk } from "@reduxjs/toolkit";
import type { IUser } from "../../types";
import { MockAuthService } from "../../services/auth/mockAuthService";
import type {
  ILoginCredentials,
  IRegisterData,
} from "../../services/auth/mockAuthService";

/**
 * Login user with credentials
 */
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials: ILoginCredentials, { rejectWithValue }) => {
    try {
      const response = await MockAuthService.login(credentials);

      if (!response.success) {
        return rejectWithValue(response.error || "Login failed");
      }

      return response.user!;
    } catch (error) {
      return rejectWithValue("Login failed. Please try again.");
    }
  }
);

/**
 * Register new user
 */
export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData: IRegisterData, { rejectWithValue }) => {
    try {
      const response = await MockAuthService.register(userData);

      if (!response.success) {
        return rejectWithValue(response.error || "Registration failed");
      }

      return response.user!;
    } catch (error) {
      return rejectWithValue("Registration failed. Please try again.");
    }
  }
);

/**
 * Logout current user
 */
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await MockAuthService.logout();
      return null;
    } catch (error) {
      return rejectWithValue("Logout failed");
    }
  }
);

/**
 * Validate current session
 */
export const validateSession = createAsyncThunk(
  "auth/validateSession",
  async (_, { rejectWithValue }) => {
    try {
      const response = await MockAuthService.validateSession();

      if (!response.success) {
        return rejectWithValue(response.error || "Session validation failed");
      }

      return response.user!;
    } catch (error) {
      return rejectWithValue("Session validation failed");
    }
  }
);

/**
 * Reset user password
 */
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (email: string, { rejectWithValue }) => {
    try {
      const response = await MockAuthService.resetPassword(email);

      if (!response.success) {
        return rejectWithValue(response.error || "Password reset failed");
      }

      return { message: response.error || "Password reset email sent" };
    } catch (error) {
      return rejectWithValue("Password reset failed. Please try again.");
    }
  }
);

/**
 * Update user profile
 */
export const updateUserProfile = createAsyncThunk(
  "auth/updateProfile",
  async (updates: Partial<IUser>, { rejectWithValue }) => {
    try {
      const response = await MockAuthService.updateProfile(updates);

      if (!response.success) {
        return rejectWithValue(response.error || "Profile update failed");
      }

      return response.user!;
    } catch (error) {
      return rejectWithValue("Profile update failed. Please try again.");
    }
  }
);

/**
 * Initialize auth state from storage
 */
export const initializeAuth = createAsyncThunk(
  "auth/initialize",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      // Check if user is already authenticated
      if (MockAuthService.isAuthenticated()) {
        // Validate the session
        const result = await dispatch(validateSession());

        if (validateSession.fulfilled.match(result)) {
          return result.payload;
        } else {
          // Session is invalid, clear it
          await MockAuthService.logout();
          return null;
        }
      }

      return null;
    } catch (error) {
      return rejectWithValue("Auth initialization failed");
    }
  }
);

