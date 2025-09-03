// ============================================================================
// PROJECT SELECTORS
// ============================================================================

import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import type { IProject, IPage, ID } from "../../types";

// Basic selectors
export const selectProjectsState = (state: RootState) => state.projects;
export const selectProjects = (state: RootState) => state.projects.projects;
export const selectCurrentProject = (state: RootState) =>
  state.projects.currentProject;
export const selectCurrentPageId = (state: RootState) =>
  state.projects.currentPageId;
export const selectProjectsLoading = (state: RootState) =>
  state.projects.isLoading;
export const selectProjectsError = (state: RootState) => state.projects.error;

// Memoized selectors
export const selectProjectById = createSelector(
  [selectProjects, (_: RootState, projectId: ID) => projectId],
  (projects, projectId) => projects.find((project) => project.id === projectId)
);

export const selectProjectsByOwner = createSelector(
  [selectProjects, (_: RootState, ownerId: ID) => ownerId],
  (projects, ownerId) =>
    projects.filter((project) => project.ownerId === ownerId)
);

export const selectCurrentProjectPages = createSelector(
  [selectCurrentProject],
  (currentProject) => currentProject?.pages || []
);

export const selectCurrentProjectPageById = createSelector(
  [selectCurrentProject, (_: RootState, pageId: ID) => pageId],
  (currentProject, pageId) =>
    currentProject?.pages.find((page) => page.id === pageId) || null
);

// Workspace-specific selectors for page management
export const selectCurrentProjectPageCount = createSelector(
  [selectCurrentProject],
  (currentProject) => currentProject?.pages.length || 0
);

export const selectCurrentProjectFirstPage = createSelector(
  [selectCurrentProjectPages],
  (pages) => pages.find((page) => page.order === 0) || pages[0] || null
);

export const selectCurrentProjectPageByOrder = createSelector(
  [selectCurrentProject, (_: RootState, order: number) => order],
  (currentProject, order) =>
    currentProject?.pages.find((page) => page.order === order) || null
);

export const selectCurrentProjectSortedPages = createSelector(
  [selectCurrentProjectPages],
  (pages) => [...pages].sort((a, b) => a.order - b.order)
);

// Current page selectors
export const selectCurrentPage = createSelector(
  [selectCurrentProject, selectCurrentPageId],
  (currentProject, currentPageId) => {
    if (!currentProject || !currentPageId) return null;
    return (
      currentProject.pages.find((page) => page.id === currentPageId) || null
    );
  }
);

export const selectCurrentPageIndex = createSelector(
  [selectCurrentProjectSortedPages, selectCurrentPageId],
  (sortedPages, currentPageId) => {
    if (!currentPageId) return -1;
    return sortedPages.findIndex((page) => page.id === currentPageId);
  }
);

export const selectProjectsCount = createSelector(
  [selectProjects],
  (projects) => projects.length
);

export const selectRecentProjects = createSelector(
  [selectProjects],
  (projects) =>
    [...projects].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 5)
);

export const selectProjectsSortedByName = createSelector(
  [selectProjects],
  (projects) => [...projects].sort((a, b) => a.title.localeCompare(b.title))
);

export const selectProjectsSortedByDate = createSelector(
  [selectProjects],
  (projects) => [...projects].sort((a, b) => b.createdAt - a.createdAt)
);

export const selectCurrentProjectPagesCount = createSelector(
  [selectCurrentProjectPages],
  (pages) => pages.length
);

export const selectCurrentProjectElementsCount = createSelector(
  [selectCurrentProjectPages],
  (pages) => pages.reduce((total, page) => total + page.elements.length, 0)
);

export const selectHasUnsavedChanges = createSelector(
  [selectCurrentProject],
  (currentProject) => {
    if (!currentProject) return false;

    // Check if project was modified in the last 5 minutes
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    return currentProject.updatedAt > fiveMinutesAgo;
  }
);

export const selectProjectStats = createSelector(
  [selectProjects],
  (projects) => {
    const totalProjects = projects.length;
    const totalPages = projects.reduce(
      (sum, project) => sum + project.pages.length,
      0
    );
    const totalElements = projects.reduce(
      (sum, project) =>
        sum +
        project.pages.reduce(
          (pageSum, page) => pageSum + page.elements.length,
          0
        ),
      0
    );

    return {
      totalProjects,
      totalPages,
      totalElements,
      averagePagesPerProject:
        totalProjects > 0 ? Math.round(totalPages / totalProjects) : 0,
      averageElementsPerPage:
        totalPages > 0 ? Math.round(totalElements / totalPages) : 0,
    };
  }
);

// Search and filter selectors
export const selectProjectsBySearch = createSelector(
  [
    selectProjects,
    (_: RootState, searchTerm: string) => searchTerm.toLowerCase(),
  ],
  (projects, searchTerm) => {
    if (!searchTerm.trim()) return projects;

    return projects.filter(
      (project) =>
        project.title.toLowerCase().includes(searchTerm) ||
        project.description?.toLowerCase().includes(searchTerm)
    );
  }
);

export const selectPagesBySearch = createSelector(
  [
    selectCurrentProjectPages,
    (_: RootState, searchTerm: string) => searchTerm.toLowerCase(),
  ],
  (pages, searchTerm) => {
    if (!searchTerm.trim()) return pages;

    return pages.filter((page) =>
      page.title.toLowerCase().includes(searchTerm)
    );
  }
);
