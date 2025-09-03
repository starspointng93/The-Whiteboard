// ============================================================================
// PAGE NAVIGATION HOOK
// ============================================================================

import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { useCurrentProject } from "./useCurrentProject";
import {
  addPage,
  removePage,
  updatePage,
  reorderPages,
  setCurrentPage,
  duplicatePage,
} from "../features/projects/reducer";
import {
  selectCurrentPageId,
  selectCurrentPage,
  selectCurrentPageIndex,
} from "../features/projects/selectors";
import type { ID } from "../types";

/**
 * Hook for managing page navigation and operations within workspace
 */
export const usePageNavigation = () => {
  const dispatch = useDispatch();
  const { currentProject, sortedPages, pageCount, hasProject } =
    useCurrentProject();

  // Get current page state from Redux
  const currentPageId = useSelector(selectCurrentPageId);
  const currentPage = useSelector(selectCurrentPage);
  const currentPageIndex = useSelector(selectCurrentPageIndex);

  // Navigation functions
  const goToPage = useCallback((pageId: ID) => {
    dispatch(setCurrentPage(pageId));
  }, []);

  const goToPageByIndex = useCallback(
    (index: number) => {
      if (index >= 0 && index < sortedPages.length) {
        dispatch(setCurrentPage(sortedPages[index].id));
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

      // Redux will automatically handle current page switching if deleted page was current
    },
    [currentProject, pageCount]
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
    [currentProject]
  );

  const duplicatePageAction = useCallback(
    (pageId: ID) => {
      if (!currentProject) return;

      dispatch(
        duplicatePage({
          projectId: currentProject.id,
          pageId,
        })
      );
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
    [currentProject]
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
    duplicatePage: duplicatePageAction,
    reorderPageList,

    // Helper booleans
    canGoNext,
    canGoPrevious,
    canDeletePage,
  };
};
