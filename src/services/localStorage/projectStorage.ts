// ============================================================================
// PROJECT STORAGE SERVICE
// ============================================================================

import type { IProject, ID } from "../../types";
import { LocalStorageService } from "./localStorageService";

// Create storage service instance for projects
const projectStorage = new LocalStorageService({
  key: "projects",
  prefix: "whiteboard",
  version: "1.0",
});

// Storage keys
const PROJECTS_KEY = "projects";
const CURRENT_PROJECT_KEY = "current_project";
const PROJECT_SETTINGS_KEY = "project_settings";

/**
 * Project storage service
 */
export class ProjectStorageService {
  /**
   * Save all projects to localStorage
   */
  static async saveProjects(projects: IProject[]): Promise<boolean> {
    try {
      return projectStorage.set(PROJECTS_KEY, projects);
    } catch (error) {
      console.error("Failed to save projects:", error);
      return false;
    }
  }

  /**
   * Load all projects from localStorage
   */
  static async loadProjects(): Promise<IProject[]> {
    try {
      const projects = projectStorage.get<IProject[]>(PROJECTS_KEY);
      return projects || [];
    } catch (error) {
      console.error("Failed to load projects:", error);
      return [];
    }
  }

  /**
   * Save current project ID
   */
  static async saveCurrentProjectId(projectId: ID | null): Promise<boolean> {
    try {
      if (projectId) {
        return projectStorage.set(CURRENT_PROJECT_KEY, projectId);
      } else {
        return projectStorage.remove(CURRENT_PROJECT_KEY);
      }
    } catch (error) {
      console.error("Failed to save current project ID:", error);
      return false;
    }
  }

  /**
   * Load current project ID
   */
  static async loadCurrentProjectId(): Promise<ID | null> {
    try {
      return projectStorage.get<ID>(CURRENT_PROJECT_KEY);
    } catch (error) {
      console.error("Failed to load current project ID:", error);
      return null;
    }
  }

  /**
   * Save project settings
   */
  static async saveProjectSettings(
    settings: Record<string, any>
  ): Promise<boolean> {
    try {
      return projectStorage.set(PROJECT_SETTINGS_KEY, settings);
    } catch (error) {
      console.error("Failed to save project settings:", error);
      return false;
    }
  }

  /**
   * Load project settings
   */
  static async loadProjectSettings(): Promise<Record<string, any>> {
    try {
      const settings =
        projectStorage.get<Record<string, any>>(PROJECT_SETTINGS_KEY);
      return settings || {};
    } catch (error) {
      console.error("Failed to load project settings:", error);
      return {};
    }
  }

  /**
   * Clear all project data
   */
  static async clearAllData(): Promise<boolean> {
    try {
      const keys = [PROJECTS_KEY, CURRENT_PROJECT_KEY, PROJECT_SETTINGS_KEY];
      return keys.every((key) => projectStorage.remove(key));
    } catch (error) {
      console.error("Failed to clear project data:", error);
      return false;
    }
  }

  /**
   * Export all project data for backup
   */
  static async exportData(): Promise<{
    projects: IProject[];
    currentProjectId: ID | null;
    settings: Record<string, any>;
    exportedAt: number;
  }> {
    try {
      const [projects, currentProjectId, settings] = await Promise.all([
        this.loadProjects(),
        this.loadCurrentProjectId(),
        this.loadProjectSettings(),
      ]);

      return {
        projects,
        currentProjectId,
        settings,
        exportedAt: Date.now(),
      };
    } catch (error) {
      console.error("Failed to export project data:", error);
      return {
        projects: [],
        currentProjectId: null,
        settings: {},
        exportedAt: Date.now(),
      };
    }
  }

  /**
   * Import project data from backup
   */
  static async importData(data: {
    projects: IProject[];
    currentProjectId?: ID | null;
    settings?: Record<string, any>;
  }): Promise<boolean> {
    try {
      const { projects, currentProjectId, settings } = data;

      // Save projects
      const projectsSaved = await this.saveProjects(projects);
      if (!projectsSaved) return false;

      // Save current project ID if provided
      if (currentProjectId !== undefined) {
        const currentProjectSaved = await this.saveCurrentProjectId(
          currentProjectId
        );
        if (!currentProjectSaved) return false;
      }

      // Save settings if provided
      if (settings) {
        const settingsSaved = await this.saveProjectSettings(settings);
        if (!settingsSaved) return false;
      }

      return true;
    } catch (error) {
      console.error("Failed to import project data:", error);
      return false;
    }
  }

  /**
   * Get storage usage information
   */
  static getStorageInfo(): {
    projectsSize: number;
    totalProjects: number;
    hasCurrentProject: boolean;
  } {
    try {
      const projects = projectStorage.get<IProject[]>(PROJECTS_KEY) || [];
      const currentProjectId = projectStorage.get<ID>(CURRENT_PROJECT_KEY);

      // Estimate size (rough calculation)
      const projectsSize = JSON.stringify(projects).length;

      return {
        projectsSize,
        totalProjects: projects.length,
        hasCurrentProject: !!currentProjectId,
      };
    } catch (error) {
      console.error("Failed to get storage info:", error);
      return {
        projectsSize: 0,
        totalProjects: 0,
        hasCurrentProject: false,
      };
    }
  }
}
