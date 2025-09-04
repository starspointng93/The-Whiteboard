// ============================================================================
// PROJECT REDUCER
// ============================================================================

import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { IProjectState, IProject, IPage, ID } from "../../types";
import { generateId } from "../../utils/canvas";
import { DEFAULT_CANVAS_SIZE } from "../../constants";

const initialState: IProjectState = {
  projects: [],
  currentProject: null,
  currentPageId: null,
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

    createProject: (
      state,
      action: PayloadAction<{
        title: string;
        description?: string;
        ownerId: ID;
      }>
    ) => {
      const { title, description, ownerId } = action.payload;
      const now = Date.now();
      const projectId = generateId();
      const pageId = generateId();

      const newProject: IProject = {
        id: projectId,
        title,
        description: description || "",
        ownerId,
        pages: [
          {
            id: pageId,
            title: "Page 1",
            projectId,
            elements: [],
            background: "#ffffff",
            size: DEFAULT_CANVAS_SIZE,
            order: 0,
            createdAt: now,
            updatedAt: now,
          },
        ],
        createdAt: now,
        updatedAt: now,
      };

      state.projects.push(newProject);
      state.currentProject = newProject;
      state.currentPageId = pageId; // Set the current page to the newly created page
    },

    addProject: (state, action: PayloadAction<IProject>) => {
      state.projects.push(action.payload);
    },

    updateProject: (
      state,
      action: PayloadAction<Partial<IProject> & { id: ID }>
    ) => {
      const { id, ...updates } = action.payload;
      const index = state.projects.findIndex((p) => p.id === id);
      if (index !== -1) {
        state.projects[index] = {
          ...state.projects[index],
          ...updates,
          updatedAt: Date.now(),
        };
        // Update current project if it's the same one
        if (state.currentProject?.id === id) {
          state.currentProject = state.projects[index];
        }
      }
    },

    duplicateProject: (state, action: PayloadAction<ID>) => {
      const originalProject = state.projects.find(
        (p) => p.id === action.payload
      );
      if (originalProject) {
        const now = Date.now();
        const newProjectId = generateId();

        const duplicatedProject: IProject = {
          ...originalProject,
          id: newProjectId,
          title: `${originalProject.title} (Copy)`,
          pages: originalProject.pages.map((page) => ({
            ...page,
            id: generateId(),
            projectId: newProjectId,
            elements: page.elements.map((element) => ({
              ...element,
              id: generateId(),
            })),
            createdAt: now,
            updatedAt: now,
          })),
          createdAt: now,
          updatedAt: now,
        };

        state.projects.push(duplicatedProject);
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
      // Reset current page when switching projects
      if (action.payload) {
        // Set to first page if project has pages
        const firstPage =
          action.payload.pages.find((page) => page.order === 0) ||
          action.payload.pages[0];
        state.currentPageId = firstPage?.id || null;
      } else {
        state.currentPageId = null;
      }
    },

    loadProject: (state, action: PayloadAction<ID>) => {
      const project = state.projects.find((p) => p.id === action.payload);
      if (project) {
        state.currentProject = project;
        // Set to first page when loading project
        const firstPage =
          project.pages.find((page) => page.order === 0) || project.pages[0];
        state.currentPageId = firstPage?.id || null;
      }
    },

    // Current page management
    setCurrentPage: (state, action: PayloadAction<ID | null>) => {
      state.currentPageId = action.payload;
    },

    // Page management
    addPage: (
      state,
      action: PayloadAction<{ projectId: ID; title?: string }>
    ) => {
      const { projectId, title } = action.payload;
      const project = state.projects.find((p) => p.id === projectId);

      if (project) {
        const now = Date.now();
        const pageId = generateId();
        const pageNumber = project.pages.length + 1;

        const newPage: IPage = {
          id: pageId,
          title: title || `Page ${pageNumber}`,
          projectId,
          elements: [],
          background: "#ffffff",
          size: DEFAULT_CANVAS_SIZE,
          order: project.pages.length,
          createdAt: now,
          updatedAt: now,
        };

        project.pages.push(newPage);
        project.updatedAt = now;

        // Update current project if it's the same one
        if (state.currentProject?.id === projectId) {
          state.currentProject = project;
          // Auto-select the new page
          state.currentPageId = newPage.id;
        }
      }
    },

    updatePage: (
      state,
      action: PayloadAction<{
        projectId: ID;
        pageId: ID;
        updates: Partial<IPage>;
      }>
    ) => {
      const { projectId, pageId, updates } = action.payload;
      const project = state.projects.find((p) => p.id === projectId);

      if (project) {
        const pageIndex = project.pages.findIndex((page) => page.id === pageId);
        if (pageIndex !== -1) {
          project.pages[pageIndex] = {
            ...project.pages[pageIndex],
            ...updates,
            updatedAt: Date.now(),
          };
          project.updatedAt = Date.now();

          // Update current project if it's the same one
          if (state.currentProject?.id === projectId) {
            state.currentProject = project;
          }
        }
      }
    },

    duplicatePage: (
      state,
      action: PayloadAction<{ projectId: ID; pageId: ID }>
    ) => {
      const { projectId, pageId } = action.payload;
      const project = state.projects.find((p) => p.id === projectId);

      if (project) {
        const originalPage = project.pages.find((page) => page.id === pageId);
        if (originalPage) {
          const now = Date.now();
          const newPageId = generateId();

          const duplicatedPage: IPage = {
            ...originalPage,
            id: newPageId,
            title: `${originalPage.title} (Copy)`,
            elements: originalPage.elements.map((element) => ({
              ...element,
              id: generateId(),
            })),
            order: project.pages.length,
            createdAt: now,
            updatedAt: now,
          };

          project.pages.push(duplicatedPage);
          project.updatedAt = now;

          // Update current project if it's the same one
          if (state.currentProject?.id === projectId) {
            state.currentProject = project;
            // Auto-select the duplicated page
            state.currentPageId = duplicatedPage.id;
          }
        }
      }
    },

    removePage: (
      state,
      action: PayloadAction<{ projectId: ID; pageId: ID }>
    ) => {
      const { projectId, pageId } = action.payload;
      const project = state.projects.find((p) => p.id === projectId);

      if (project && project.pages.length > 1) {
        // Don't allow removing the last page
        project.pages = project.pages.filter((page) => page.id !== pageId);

        // Reorder remaining pages
        project.pages.forEach((page, index) => {
          page.order = index;
        });

        project.updatedAt = Date.now();

        // Update current project if it's the same one
        if (state.currentProject?.id === projectId) {
          state.currentProject = project;
        }
      }
    },

    reorderPages: (
      state,
      action: PayloadAction<{ projectId: ID; pageIds: ID[] }>
    ) => {
      const { projectId, pageIds } = action.payload;
      const project = state.projects.find((p) => p.id === projectId);

      if (project) {
        const reorderedPages: IPage[] = [];

        pageIds.forEach((pageId, index) => {
          const page = project.pages.find((p) => p.id === pageId);
          if (page) {
            reorderedPages.push({
              ...page,
              order: index,
              updatedAt: Date.now(),
            });
          }
        });

        project.pages = reorderedPages;
        project.updatedAt = Date.now();

        // Update current project if it's the same one
        if (state.currentProject?.id === projectId) {
          state.currentProject = project;
        }
      }
    },

    // Bulk operations
    clearAllProjects: (state) => {
      state.projects = [];
      state.currentProject = null;
    },

    importProjects: (state, action: PayloadAction<IProject[]>) => {
      // Merge imported projects, avoiding duplicates
      const existingIds = new Set(state.projects.map((p) => p.id));
      const newProjects = action.payload.filter((p) => !existingIds.has(p.id));
      state.projects.push(...newProjects);
    },
  },
});

export const {
  // Loading states
  setLoading,
  setError,

  // Project CRUD
  setProjects,
  createProject,
  addProject,
  updateProject,
  duplicateProject,
  removeProject,

  // Project management
  setCurrentProject,
  loadProject,

  // Page management
  setCurrentPage,
  addPage,
  updatePage,
  duplicatePage,
  removePage,
  reorderPages,

  // Bulk operations
  clearAllProjects,
  importProjects,
} = projectSlice.actions;

export default projectSlice.reducer;
