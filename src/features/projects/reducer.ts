// ============================================================================
// PROJECT REDUCER
// ============================================================================

import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { IProjectState, IProject, ID } from "../../types";

const initialState: IProjectState = {
  projects: [],
  currentProject: null,
  isLoading: false,
  error: null,
};

const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    // Loading states
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // Project CRUD
    setProjects: (state, action: PayloadAction<IProject[]>) => {
      state.projects = action.payload;
    },
    addProject: (state, action: PayloadAction<IProject>) => {
      state.projects.push(action.payload);
    },
    updateProject: (state, action: PayloadAction<IProject>) => {
      const index = state.projects.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.projects[index] = action.payload;
      }
      // Update current project if it's the same one
      if (state.currentProject?.id === action.payload.id) {
        state.currentProject = action.payload;
      }
    },
    removeProject: (state, action: PayloadAction<ID>) => {
      state.projects = state.projects.filter((p) => p.id !== action.payload);
      // Clear current project if it was deleted
      if (state.currentProject?.id === action.payload) {
        state.currentProject = null;
      }
    },

    // Current project management
    setCurrentProject: (state, action: PayloadAction<IProject | null>) => {
      state.currentProject = action.payload;
    },
  },
});

export const {
  setLoading,
  setError,
  setProjects,
  addProject,
  updateProject,
  removeProject,
  setCurrentProject,
} = projectSlice.actions;

export default projectSlice.reducer;
