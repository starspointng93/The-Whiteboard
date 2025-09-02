// ============================================================================
// UI STATE TYPES
// ============================================================================

import { ID, Timestamp } from "./common";

export interface IUIState {
  sidebarVisible: boolean;
  toolbarVisible: boolean;
  propertiesPanelVisible: boolean;
  isFullscreen: boolean;
  theme: "light" | "dark";
  notifications: INotification[];
}

export interface INotification {
  id: ID;
  type: "success" | "error" | "warning" | "info";
  message: string;
  duration?: number;
  timestamp: Timestamp;
}

