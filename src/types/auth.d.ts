// ============================================================================
// USER & AUTHENTICATION TYPES
// ============================================================================

import { ID, Timestamp } from "./common";

export interface IUser {
  id: ID;
  name: string;
}

export interface IAuthState {
  isAuthenticated: boolean;
  currentUser: IUser | null;
  isLoading: boolean;
  error: string | null;
}

