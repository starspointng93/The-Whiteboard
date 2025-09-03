// ============================================================================
// CURRENT PROJECT HOOK
// ============================================================================

import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import {
  selectCurrentProject,
  selectCurrentProjectPages,
  selectCurrentProjectPageCount,
  selectCurrentProjectFirstPage,
  selectCurrentProjectSortedPages,
} from "../features/projects/selectors";

/**
 * Hook for accessing current project and its pages in workspace
 */
export const useCurrentProject = () => {
  const currentProject = useSelector(selectCurrentProject);
  const pages = useSelector(selectCurrentProjectPages);
  const pageCount = useSelector(selectCurrentProjectPageCount);
  const firstPage = useSelector(selectCurrentProjectFirstPage);
  const sortedPages = useSelector(selectCurrentProjectSortedPages);

  // Helper functions
  const hasProject = !!currentProject;
  const hasPages = pageCount > 0;
  const isMultiPage = pageCount > 1;

  // Project metadata
  const projectTitle = currentProject?.title || "";
  const projectDescription = currentProject?.description || "";
  const projectId = currentProject?.id || "";

  return {
    // Project data
    currentProject,
    projectId,
    projectTitle,
    projectDescription,

    // Page data
    pages,
    sortedPages,
    pageCount,
    firstPage,

    // Helper booleans
    hasProject,
    hasPages,
    isMultiPage,
  };
};
