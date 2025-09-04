// ============================================================================
// PROJECT ASYNC THUNKS
// ============================================================================

import { createAsyncThunk } from "@reduxjs/toolkit";
import type { IProject, ID } from "../../types";
import { ProjectStorageService } from "../../services/localStorage/projectStorage";

// Storage keys
// const PROJECTS_STORAGE_KEY = "whiteboard_projects";
// const CURRENT_PROJECT_KEY = "whiteboard_current_project";

/**
 * Load all projects from localStorage
 */
export const loadProjectsFromStorage = createAsyncThunk(
  "projects/loadFromStorage",
  async (_, { rejectWithValue }) => {
    try {
      const projects = await ProjectStorageService.loadProjects();
      return projects;
    } catch (error) {
      return rejectWithValue("Failed to load projects from storage");
    }
  }
);

/**
 * Save all projects to localStorage
 */
export const saveProjectsToStorage = createAsyncThunk(
  "projects/saveToStorage",
  async (projects: IProject[], { rejectWithValue }) => {
    try {
      const success = await ProjectStorageService.saveProjects(projects);
      if (!success) {
        throw new Error("Failed to save projects");
      }
      return projects;
    } catch (error) {
      return rejectWithValue("Failed to save projects to storage");
    }
  }
);

/**
 * Save current project to localStorage
 */
export const saveCurrentProjectToStorage = createAsyncThunk(
  "projects/saveCurrentToStorage",
  async (project: IProject | null, { rejectWithValue }) => {
    try {
      const success = await ProjectStorageService.saveCurrentProjectId(
        project?.id || null
      );
      if (!success) {
        throw new Error("Failed to save current project");
      }
      return project;
    } catch (error) {
      return rejectWithValue("Failed to save current project to storage");
    }
  }
);

/**
 * Load current project from localStorage
 */
export const loadCurrentProjectFromStorage = createAsyncThunk(
  "projects/loadCurrentFromStorage",
  async (_, { getState, rejectWithValue }) => {
    try {
      const currentProjectId =
        await ProjectStorageService.loadCurrentProjectId();
      if (!currentProjectId) return null;

      const state = getState() as { projects: { projects: IProject[] } };
      const project = state.projects.projects.find(
        (p) => p.id === currentProjectId
      );

      return project || null;
    } catch (error) {
      return rejectWithValue("Failed to load current project from storage");
    }
  }
);

/**
 * Create and save a new project
 */
export const createAndSaveProject = createAsyncThunk(
  "projects/createAndSave",
  async (
    projectData: { title: string; description?: string; ownerId: ID },
    { dispatch, getState, rejectWithValue }
  ) => {
    try {
      // Create project using the reducer action
      dispatch({
        type: "projects/createProject",
        payload: projectData,
      });

      // Get updated state
      const state = getState() as {
        projects: { projects: IProject[]; currentProject: IProject | null };
      };

      // Save to storage
      await dispatch(saveProjectsToStorage(state.projects.projects));
      await dispatch(
        saveCurrentProjectToStorage(state.projects.currentProject)
      );

      return state.projects.currentProject;
    } catch (error) {
      return rejectWithValue("Failed to create and save project");
    }
  }
);

/**
 * Update and save a project
 */
export const updateAndSaveProject = createAsyncThunk(
  "projects/updateAndSave",
  async (
    updates: Partial<IProject> & { id: ID },
    { dispatch, getState, rejectWithValue }
  ) => {
    try {
      // Update project using the reducer action
      dispatch({ type: "projects/updateProject", payload: updates });

      // Get updated state
      const state = getState() as { projects: { projects: IProject[] } };

      // Save to storage
      await dispatch(saveProjectsToStorage(state.projects.projects));

      return updates;
    } catch (error) {
      return rejectWithValue("Failed to update and save project");
    }
  }
);

/**
 * Delete and remove project from storage
 */
export const deleteAndRemoveProject = createAsyncThunk(
  "projects/deleteAndRemove",
  async (projectId: ID, { dispatch, getState, rejectWithValue }) => {
    try {
      // Remove project using the reducer action
      dispatch({ type: "projects/removeProject", payload: projectId });

      // Get updated state
      const state = getState() as {
        projects: { projects: IProject[]; currentProject: IProject | null };
      };

      // Save to storage
      await dispatch(saveProjectsToStorage(state.projects.projects));
      await dispatch(
        saveCurrentProjectToStorage(state.projects.currentProject)
      );

      return projectId;
    } catch (error) {
      return rejectWithValue("Failed to delete and remove project");
    }
  }
);

/**
 * Auto-save current project (debounced)
 */
let autoSaveTimeout: NodeJS.Timeout | null = null;

export const autoSaveCurrentProject = createAsyncThunk(
  "projects/autoSave",
  async (_, { getState, dispatch }) => {
    // Clear existing timeout
    if (autoSaveTimeout) {
      clearTimeout(autoSaveTimeout);
    }

    // Set new timeout for auto-save
    return new Promise<void>((resolve) => {
      autoSaveTimeout = setTimeout(async () => {
        const state = getState() as {
          projects: { projects: IProject[]; currentProject: IProject | null };
        };

        if (state.projects.currentProject) {
          await dispatch(saveProjectsToStorage(state.projects.projects));
          await dispatch(
            saveCurrentProjectToStorage(state.projects.currentProject)
          );
        }

        resolve();
      }, 2000); // Auto-save after 2 seconds of inactivity
    });
  }
);
