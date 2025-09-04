// ============================================================================
// UI REDUCER
// ============================================================================

import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { IUIState, INotification, ID } from "../../types";

const initialState: IUIState = {
  sidebarVisible: true,
  toolbarVisible: true,
  propertiesPanelVisible: true,
  isFullscreen: false,
  theme: "light",
  notifications: [],
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    // Panel visibility
    toggleSidebar: (state) => {
      state.sidebarVisible = !state.sidebarVisible;
    },
    setSidebarVisible: (state, action: PayloadAction<boolean>) => {
      state.sidebarVisible = action.payload;
    },
    toggleToolbar: (state) => {
      state.toolbarVisible = !state.toolbarVisible;
    },
    setToolbarVisible: (state, action: PayloadAction<boolean>) => {
      state.toolbarVisible = action.payload;
    },
    togglePropertiesPanel: (state) => {
      state.propertiesPanelVisible = !state.propertiesPanelVisible;
    },
    setPropertiesPanelVisible: (state, action: PayloadAction<boolean>) => {
      state.propertiesPanelVisible = action.payload;
    },

    // Fullscreen
    toggleFullscreen: (state) => {
      state.isFullscreen = !state.isFullscreen;
    },
    setFullscreen: (state, action: PayloadAction<boolean>) => {
      state.isFullscreen = action.payload;
    },

    // Theme
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
    setTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.theme = action.payload;
    },

    // Notifications
    addNotification: (state, action: PayloadAction<INotification>) => {
      state.notifications.push(action.payload);
    },
    removeNotification: (state, action: PayloadAction<ID>) => {
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload
      );
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },

    // Reset UI to defaults
    resetUI: () => initialState,
  },
});

export const {
  toggleSidebar,
  setSidebarVisible,
  toggleToolbar,
  setToolbarVisible,
  togglePropertiesPanel,
  setPropertiesPanelVisible,
  toggleFullscreen,
  setFullscreen,
  toggleTheme,
  setTheme,
  addNotification,
  removeNotification,
  clearNotifications,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;
