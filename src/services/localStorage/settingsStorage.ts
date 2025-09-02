// ============================================================================
// SETTINGS STORAGE SERVICE
// ============================================================================

import type { IToolState, IUIState } from "../../types";
import { LocalStorageService } from "./localStorageService";

// Create storage service instance for settings
const settingsStorage = new LocalStorageService({
  key: "settings",
  prefix: "whiteboard",
  version: "1.0",
});

// Storage keys
const UI_SETTINGS_KEY = "ui_settings";
const TOOL_SETTINGS_KEY = "tool_settings";
const USER_PREFERENCES_KEY = "user_preferences";
const RECENT_COLORS_KEY = "recent_colors";

export interface IUserPreferences {
  autoSave: boolean;
  autoSaveInterval: number; // in seconds
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
  theme: "light" | "dark" | "auto";
  language: string;
  shortcuts: Record<string, string>;
}

/**
 * Settings storage service for user preferences and app settings
 */
export class SettingsStorageService {
  /**
   * Save UI settings
   */
  static async saveUISettings(settings: Partial<IUIState>): Promise<boolean> {
    try {
      return settingsStorage.set(UI_SETTINGS_KEY, settings);
    } catch (error) {
      console.error("Failed to save UI settings:", error);
      return false;
    }
  }

  /**
   * Load UI settings
   */
  static async loadUISettings(): Promise<Partial<IUIState> | null> {
    try {
      return settingsStorage.get<Partial<IUIState>>(UI_SETTINGS_KEY);
    } catch (error) {
      console.error("Failed to load UI settings:", error);
      return null;
    }
  }

  /**
   * Save tool settings
   */
  static async saveToolSettings(
    settings: Partial<IToolState>
  ): Promise<boolean> {
    try {
      return settingsStorage.set(TOOL_SETTINGS_KEY, settings);
    } catch (error) {
      console.error("Failed to save tool settings:", error);
      return false;
    }
  }

  /**
   * Load tool settings
   */
  static async loadToolSettings(): Promise<Partial<IToolState> | null> {
    try {
      return settingsStorage.get<Partial<IToolState>>(TOOL_SETTINGS_KEY);
    } catch (error) {
      console.error("Failed to load tool settings:", error);
      return null;
    }
  }

  /**
   * Save user preferences
   */
  static async saveUserPreferences(
    preferences: Partial<IUserPreferences>
  ): Promise<boolean> {
    try {
      const existing = await this.loadUserPreferences();
      const merged = { ...existing, ...preferences };
      return settingsStorage.set(USER_PREFERENCES_KEY, merged);
    } catch (error) {
      console.error("Failed to save user preferences:", error);
      return false;
    }
  }

  /**
   * Load user preferences with defaults
   */
  static async loadUserPreferences(): Promise<IUserPreferences> {
    try {
      const preferences =
        settingsStorage.get<Partial<IUserPreferences>>(USER_PREFERENCES_KEY);

      // Return defaults merged with saved preferences
      return {
        autoSave: true,
        autoSaveInterval: 30,
        showGrid: false,
        snapToGrid: false,
        gridSize: 20,
        theme: "light",
        language: "en",
        shortcuts: {
          undo: "ctrl+z",
          redo: "ctrl+y",
          save: "ctrl+s",
          copy: "ctrl+c",
          paste: "ctrl+v",
          delete: "delete",
          selectAll: "ctrl+a",
        },
        ...preferences,
      };
    } catch (error) {
      console.error("Failed to load user preferences:", error);
      // Return defaults on error
      return {
        autoSave: true,
        autoSaveInterval: 30,
        showGrid: false,
        snapToGrid: false,
        gridSize: 20,
        theme: "light",
        language: "en",
        shortcuts: {
          undo: "ctrl+z",
          redo: "ctrl+y",
          save: "ctrl+s",
          copy: "ctrl+c",
          paste: "ctrl+v",
          delete: "delete",
          selectAll: "ctrl+a",
        },
      };
    }
  }

  /**
   * Save recent colors
   */
  static async saveRecentColors(colors: string[]): Promise<boolean> {
    try {
      // Limit to last 20 colors
      const limitedColors = colors.slice(-20);
      return settingsStorage.set(RECENT_COLORS_KEY, limitedColors);
    } catch (error) {
      console.error("Failed to save recent colors:", error);
      return false;
    }
  }

  /**
   * Load recent colors
   */
  static async loadRecentColors(): Promise<string[]> {
    try {
      const colors = settingsStorage.get<string[]>(RECENT_COLORS_KEY);
      return colors || [];
    } catch (error) {
      console.error("Failed to load recent colors:", error);
      return [];
    }
  }

  /**
   * Add color to recent colors
   */
  static async addRecentColor(color: string): Promise<boolean> {
    try {
      const recentColors = await this.loadRecentColors();

      // Remove if already exists
      const filtered = recentColors.filter((c) => c !== color);

      // Add to beginning
      filtered.unshift(color);

      return this.saveRecentColors(filtered);
    } catch (error) {
      console.error("Failed to add recent color:", error);
      return false;
    }
  }

  /**
   * Export all settings for backup
   */
  static async exportSettings(): Promise<{
    uiSettings: Partial<IUIState> | null;
    toolSettings: Partial<IToolState> | null;
    userPreferences: IUserPreferences;
    recentColors: string[];
    exportedAt: number;
  }> {
    try {
      const [uiSettings, toolSettings, userPreferences, recentColors] =
        await Promise.all([
          this.loadUISettings(),
          this.loadToolSettings(),
          this.loadUserPreferences(),
          this.loadRecentColors(),
        ]);

      return {
        uiSettings,
        toolSettings,
        userPreferences,
        recentColors,
        exportedAt: Date.now(),
      };
    } catch (error) {
      console.error("Failed to export settings:", error);
      return {
        uiSettings: null,
        toolSettings: null,
        userPreferences: await this.loadUserPreferences(),
        recentColors: [],
        exportedAt: Date.now(),
      };
    }
  }

  /**
   * Import settings from backup
   */
  static async importSettings(data: {
    uiSettings?: Partial<IUIState>;
    toolSettings?: Partial<IToolState>;
    userPreferences?: Partial<IUserPreferences>;
    recentColors?: string[];
  }): Promise<boolean> {
    try {
      const { uiSettings, toolSettings, userPreferences, recentColors } = data;

      let success = true;

      if (uiSettings) {
        success = (await this.saveUISettings(uiSettings)) && success;
      }

      if (toolSettings) {
        success = (await this.saveToolSettings(toolSettings)) && success;
      }

      if (userPreferences) {
        success = (await this.saveUserPreferences(userPreferences)) && success;
      }

      if (recentColors) {
        success = (await this.saveRecentColors(recentColors)) && success;
      }

      return success;
    } catch (error) {
      console.error("Failed to import settings:", error);
      return false;
    }
  }

  /**
   * Reset all settings to defaults
   */
  static async resetAllSettings(): Promise<boolean> {
    try {
      const keys = [
        UI_SETTINGS_KEY,
        TOOL_SETTINGS_KEY,
        USER_PREFERENCES_KEY,
        RECENT_COLORS_KEY,
      ];
      let success = true;

      keys.forEach((key) => {
        if (!settingsStorage.remove(key)) {
          success = false;
        }
      });

      return success;
    } catch (error) {
      console.error("Failed to reset settings:", error);
      return false;
    }
  }

  /**
   * Get storage info for settings
   */
  static getStorageInfo(): {
    totalSize: number;
    settingsCount: number;
  } {
    try {
      const storageInfo = settingsStorage.getStorageInfo();
      return {
        totalSize: storageInfo.totalSize,
        settingsCount: storageInfo.totalKeys,
      };
    } catch (error) {
      console.error("Failed to get settings storage info:", error);
      return { totalSize: 0, settingsCount: 0 };
    }
  }
}
