// ============================================================================
// PAGE NAVIGATION HOOK
// ============================================================================

import { useState, useCallback } from "react";
import { useDispatch } from "react-redux";
import { useCurrentProject } from "./useCurrentProject";
import {
  addPage,
  removePage,
  updatePage,
  reorderPages,
} from "../features/projects/reducer";
import type { ID } from "../types";

/**
 * Hook for managing page navigation and operations within workspace
 */
export const usePageNavigation = () => {
  const dispatch = useDispatch();
  const { currentProject, sortedPages, pageCount, hasProject } =
    useCurrentProject();

  const [currentPageId, setCurrentPageId] = useState<ID | null>(null);

  // Get current page or default to first page
  const getCurrentPage = useCallback(() => {
    if (!hasProject || !sortedPages.length) return null;

    if (currentPageId) {
      const page = sortedPages.find((p) => p.id === currentPageId);
      if (page) return page;
    }

    // Default to first page
    return sortedPages[0];
  }, [hasProject, sortedPages, currentPageId]);

  const currentPage = getCurrentPage();
  const currentPageIndex = currentPage
    ? sortedPages.findIndex((p) => p.id === currentPage.id)
    : -1;

  // Navigation functions
  const goToPage = useCallback((pageId: ID) => {
    setCurrentPageId(pageId);
  }, []);

  const goToPageByIndex = useCallback(
    (index: number) => {
      if (index >= 0 && index < sortedPages.length) {
        setCurrentPageId(sortedPages[index].id);
      }
    },
    [sortedPages]
  );

  const goToNextPage = useCallback(() => {
    if (currentPageIndex < sortedPages.length - 1) {
      goToPageByIndex(currentPageIndex + 1);
    }
  }, [currentPageIndex, sortedPages.length, goToPageByIndex]);

  const goToPreviousPage = useCallback(() => {
    if (currentPageIndex > 0) {
      goToPageByIndex(currentPageIndex - 1);
    }
  }, [currentPageIndex, goToPageByIndex]);

  const goToFirstPage = useCallback(() => {
    if (sortedPages.length > 0) {
      goToPageByIndex(0);
    }
  }, [sortedPages.length, goToPageByIndex]);

  const goToLastPage = useCallback(() => {
    if (sortedPages.length > 0) {
      goToPageByIndex(sortedPages.length - 1);
    }
  }, [sortedPages.length, goToPageByIndex]);

  // Page management functions
  const createNewPage = useCallback(
    (title?: string) => {
      if (!currentProject) return;

      dispatch(
        addPage({
          projectId: currentProject.id,
          title: title || `Page ${pageCount + 1}`,
        })
      );
    },
    [dispatch, currentProject, pageCount]
  );

  const deletePage = useCallback(
    (pageId: ID) => {
      if (!currentProject || pageCount <= 1) return; // Don't delete last page

      dispatch(
        removePage({
          projectId: currentProject.id,
          pageId,
        })
      );

      // If we deleted the current page, navigate to first page
      if (pageId === currentPageId) {
        goToFirstPage();
      }
    },
    [dispatch, currentProject, pageCount, currentPageId, goToFirstPage]
  );

  const updatePageTitle = useCallback(
    (pageId: ID, title: string) => {
      if (!currentProject) return;

      dispatch(
        updatePage({
          projectId: currentProject.id,
          pageId,
          updates: { title },
        })
      );
    },
    [dispatch, currentProject]
  );

  const duplicatePage = useCallback(
    (pageId: ID) => {
      if (!currentProject) return;

      // TODO: Implement duplicate page functionality in reducer
      console.log("Duplicate page:", pageId);
    },
    [currentProject]
  );

  const reorderPageList = useCallback(
    (pageIds: ID[]) => {
      if (!currentProject) return;

      dispatch(
        reorderPages({
          projectId: currentProject.id,
          pageIds,
        })
      );
    },
    [dispatch, currentProject]
  );

  // Helper booleans
  const canGoNext = currentPageIndex < sortedPages.length - 1;
  const canGoPrevious = currentPageIndex > 0;
  const canDeletePage = pageCount > 1; // Don't allow deleting the last page

  return {
    // Current page state
    currentPage,
    currentPageId: currentPage?.id || null,
    currentPageIndex,

    // Navigation functions
    goToPage,
    goToPageByIndex,
    goToNextPage,
    goToPreviousPage,
    goToFirstPage,
    goToLastPage,

    // Page management functions
    createNewPage,
    deletePage,
    updatePageTitle,
    duplicatePage,
    reorderPageList,

    // Helper booleans
    canGoNext,
    canGoPrevious,
    canDeletePage,
  };
};
