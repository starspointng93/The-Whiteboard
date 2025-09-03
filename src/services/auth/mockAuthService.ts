// ============================================================================
// MOCK AUTHENTICATION SERVICE
// ============================================================================

import type { IUser } from "../../types";
import { generateId } from "../../utils/canvas";
import { LocalStorageService } from "../localStorage/localStorageService";

// Create storage service instance for auth
const authStorage = new LocalStorageService({
  key: "auth",
  prefix: "whiteboard",
  version: "1.0",
});

export interface ILoginCredentials {
  email: string;
  password: string;
}

export interface IRegisterData {
  name: string;
  email: string;
  password: string;
}

export interface IAuthResponse {
  success: boolean;
  user?: IUser;
  token?: string;
  error?: string;
}

// Demo users for testing
const DEMO_USERS: Array<IUser & { password: string }> = [
  {
    id: "demo-user-1",
    name: "Alice Johnson",
    password: "demo123",
  },
  {
    id: "demo-user-2",
    name: "Bob Smith",
    password: "demo123",
  },
  {
    id: "demo-user-3",
    name: "Carol Davis",
    password: "demo123",
  },
];

// Simulate network delay
const simulateDelay = (ms: number = 1000): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Mock authentication service for demo purposes
 */
export class MockAuthService {
  private static readonly TOKEN_KEY = "auth_token";
  private static readonly USER_KEY = "current_user";

  /**
   * Simulate user login
   */
  static async login(credentials: ILoginCredentials): Promise<IAuthResponse> {
    try {
      await simulateDelay(800); // Simulate network delay

      const { email, password } = credentials;

      // Find user by email (case insensitive)
      const user = DEMO_USERS.find(
        (u) =>
          u.name.toLowerCase() === email.toLowerCase() ||
          `${u.name.toLowerCase().replace(" ", ".")}@demo.com` ===
            email.toLowerCase()
      );

      if (!user) {
        return {
          success: false,
          error:
            "User not found. Try: alice.johnson@demo.com, bob.smith@demo.com, or carol.davis@demo.com",
        };
      }

      if (user.password !== password) {
        return {
          success: false,
          error: "Invalid password. Use 'demo123' for all demo users.",
        };
      }

      // Generate mock token
      const token = `mock_token_${user.id}_${Date.now()}`;

      // Store auth data
      localStorage.setItem(this.TOKEN_KEY, token);
      localStorage.setItem(
        this.USER_KEY,
        JSON.stringify({
          id: user.id,
          name: user.name,
        })
      );

      return {
        success: true,
        user: {
          id: user.id,
          name: user.name,
        },
        token,
      };
    } catch (error) {
      return {
        success: false,
        error: "Login failed. Please try again.",
      };
    }
  }

  /**
   * Simulate user registration
   */
  static async register(data: IRegisterData): Promise<IAuthResponse> {
    try {
      await simulateDelay(1000); // Simulate network delay

      const { name, email, password } = data;

      // Basic validation
      if (!name.trim()) {
        return {
          success: false,
          error: "Name is required",
        };
      }

      if (!email.trim() || !email.includes("@")) {
        return {
          success: false,
          error: "Valid email is required",
        };
      }

      if (password.length < 6) {
        return {
          success: false,
          error: "Password must be at least 6 characters",
        };
      }

      // Check if user already exists (by email)
      const existingUser = DEMO_USERS.find(
        (u) =>
          `${u.name.toLowerCase().replace(" ", ".")}@demo.com` ===
          email.toLowerCase()
      );

      if (existingUser) {
        return {
          success: false,
          error: "User with this email already exists",
        };
      }

      // Create new user
      const newUser: IUser = {
        id: generateId(),
        name: name.trim(),
      };

      // Generate mock token
      const token = `mock_token_${newUser.id}_${Date.now()}`;

      // Store auth data
      authStorage.set(this.TOKEN_KEY, token);
      authStorage.set(this.USER_KEY, newUser);

      return {
        success: true,
        user: newUser,
        token,
      };
    } catch (error) {
      return {
        success: false,
        error: "Registration failed. Please try again.",
      };
    }
  }

  /**
   * Logout user
   */
  static async logout(): Promise<void> {
    try {
      await simulateDelay(300); // Simulate network delay

      // Clear stored auth data
      authStorage.remove(this.TOKEN_KEY);
      authStorage.remove(this.USER_KEY);
    } catch (error) {
      console.error("Logout error:", error);
      // Still clear local data even if there's an error
      authStorage.remove(this.TOKEN_KEY);
      authStorage.remove(this.USER_KEY);
    }
  }

  /**
   * Check if user is authenticated
   */
  static isAuthenticated(): boolean {
    try {
      const token = authStorage.get<string>(this.TOKEN_KEY);
      const user = authStorage.get<IUser>(this.USER_KEY);
      return !!(token && user);
    } catch (error) {
      return false;
    }
  }

  /**
   * Get current user from storage
   */
  static getCurrentUser(): IUser | null {
    try {
      return authStorage.get<IUser>(this.USER_KEY);
    } catch (error) {
      console.error("Error getting current user:", error);
      return null;
    }
  }

  /**
   * Get current auth token
   */
  static getToken(): string | null {
    try {
      return authStorage.get<string>(this.TOKEN_KEY);
    } catch (error) {
      return null;
    }
  }

  /**
   * Validate current session
   */
  static async validateSession(): Promise<IAuthResponse> {
    try {
      await simulateDelay(500); // Simulate network delay

      const token = this.getToken();
      const user = this.getCurrentUser();

      if (!token || !user) {
        return {
          success: false,
          error: "No valid session found",
        };
      }

      // In a real app, you would validate the token with the server
      // For demo purposes, we'll just check if the token exists and is recent
      const tokenParts = token.split("_");
      const tokenTimestamp = parseInt(tokenParts[tokenParts.length - 1]);
      const now = Date.now();
      const tokenAge = now - tokenTimestamp;

      // Token expires after 24 hours (for demo)
      if (tokenAge > 24 * 60 * 60 * 1000) {
        this.logout(); // Clear expired session
        return {
          success: false,
          error: "Session expired",
        };
      }

      return {
        success: true,
        user,
        token,
      };
    } catch (error) {
      return {
        success: false,
        error: "Session validation failed",
      };
    }
  }

  /**
   * Get demo user credentials for testing
   */
  static getDemoCredentials(): Array<{
    email: string;
    password: string;
    name: string;
  }> {
    return DEMO_USERS.map((user) => ({
      email: `${user.name.toLowerCase().replace(" ", ".")}@demo.com`,
      password: user.password,
      name: user.name,
    }));
  }

  /**
   * Reset password (mock implementation)
   */
  static async resetPassword(email: string): Promise<IAuthResponse> {
    try {
      await simulateDelay(1000);

      // Check if user exists
      const user = DEMO_USERS.find(
        (u) =>
          `${u.name.toLowerCase().replace(" ", ".")}@demo.com` ===
          email.toLowerCase()
      );

      if (!user) {
        return {
          success: false,
          error: "No user found with this email address",
        };
      }

      // In a real app, you would send a reset email
      return {
        success: true,
        error: `Password reset email sent to ${email}. For demo purposes, the password remains 'demo123'.`,
      };
    } catch (error) {
      return {
        success: false,
        error: "Password reset failed. Please try again.",
      };
    }
  }

  /**
   * Update user profile
   */
  static async updateProfile(updates: Partial<IUser>): Promise<IAuthResponse> {
    try {
      await simulateDelay(800);

      const currentUser = this.getCurrentUser();
      if (!currentUser) {
        return {
          success: false,
          error: "No authenticated user found",
        };
      }

      const updatedUser: IUser = {
        ...currentUser,
        ...updates,
      };

      // Update stored user data
      authStorage.set(this.USER_KEY, updatedUser);

      return {
        success: true,
        user: updatedUser,
      };
    } catch (error) {
      return {
        success: false,
        error: "Profile update failed. Please try again.",
      };
    }
  }
}
