// ============================================================================
// PROJECT UTILITY FUNCTIONS
// ============================================================================

import type { IProject, IPage, ICanvasElement, ID } from "../types";
import { generateId } from "./canvas";
import { DEFAULT_CANVAS_SIZE } from "../constants";

/**
 * Create a new empty project
 */
export const createEmptyProject = (
  title: string,
  ownerId: ID,
  description?: string
): IProject => {
  const now = Date.now();
  const projectId = generateId();
  const pageId = generateId();

  return {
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
};

/**
 * Create a new empty page
 */
export const createEmptyPage = (
  projectId: ID,
  title?: string,
  order?: number
): IPage => {
  const now = Date.now();

  return {
    id: generateId(),
    title: title || `Page ${(order || 0) + 1}`,
    projectId,
    elements: [],
    background: "#ffffff",
    size: DEFAULT_CANVAS_SIZE,
    order: order || 0,
    createdAt: now,
    updatedAt: now,
  };
};

/**
 * Clone a project with new IDs
 */
export const cloneProject = (
  originalProject: IProject,
  newTitle?: string
): IProject => {
  const now = Date.now();
  const newProjectId = generateId();

  return {
    ...originalProject,
    id: newProjectId,
    title: newTitle || `${originalProject.title} (Copy)`,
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
};

/**
 * Clone a page with new IDs
 */
export const clonePage = (
  originalPage: IPage,
  newTitle?: string,
  newOrder?: number
): IPage => {
  const now = Date.now();

  return {
    ...originalPage,
    id: generateId(),
    title: newTitle || `${originalPage.title} (Copy)`,
    elements: originalPage.elements.map((element) => ({
      ...element,
      id: generateId(),
    })),
    order: newOrder !== undefined ? newOrder : originalPage.order,
    createdAt: now,
    updatedAt: now,
  };
};

/**
 * Validate project data
 */
export const validateProject = (project: Partial<IProject>): string[] => {
  const errors: string[] = [];

  if (!project.title?.trim()) {
    errors.push("Project title is required");
  }

  if (project.title && project.title.length > 100) {
    errors.push("Project title must be less than 100 characters");
  }

  if (project.description && project.description.length > 500) {
    errors.push("Project description must be less than 500 characters");
  }

  if (!project.ownerId) {
    errors.push("Project owner is required");
  }

  if (project.pages && project.pages.length === 0) {
    errors.push("Project must have at least one page");
  }

  return errors;
};

/**
 * Validate page data
 */
export const validatePage = (page: Partial<IPage>): string[] => {
  const errors: string[] = [];

  if (!page.title?.trim()) {
    errors.push("Page title is required");
  }

  if (page.title && page.title.length > 50) {
    errors.push("Page title must be less than 50 characters");
  }

  if (!page.projectId) {
    errors.push("Page must belong to a project");
  }

  if (page.size) {
    if (page.size.width < 100 || page.size.width > 10000) {
      errors.push("Page width must be between 100 and 10000 pixels");
    }
    if (page.size.height < 100 || page.size.height > 10000) {
      errors.push("Page height must be between 100 and 10000 pixels");
    }
  }

  return errors;
};

/**
 * Calculate project statistics
 */
export const calculateProjectStats = (project: IProject) => {
  const totalPages = project.pages.length;
  const totalElements = project.pages.reduce(
    (sum, page) => sum + page.elements.length,
    0
  );

  const elementsByType = project.pages.reduce((acc, page) => {
    page.elements.forEach((element) => {
      acc[element.type] = (acc[element.type] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  return {
    totalPages,
    totalElements,
    elementsByType,
    averageElementsPerPage:
      totalPages > 0 ? Math.round(totalElements / totalPages) : 0,
    lastModified: Math.max(
      project.updatedAt,
      ...project.pages.map((p) => p.updatedAt)
    ),
  };
};

/**
 * Search elements within a project
 */
export const searchProjectElements = (
  project: IProject,
  searchTerm: string
): { page: IPage; elements: ICanvasElement[] }[] => {
  const results: { page: IPage; elements: ICanvasElement[] }[] = [];
  const term = searchTerm.toLowerCase();

  project.pages.forEach((page) => {
    const matchingElements = page.elements.filter((element) => {
      if (element.type === "text") {
        return element.text.toLowerCase().includes(term);
      }
      if (element.type === "shape" && element.text) {
        return element.text.toLowerCase().includes(term);
      }
      return false;
    });

    if (matchingElements.length > 0) {
      results.push({ page, elements: matchingElements });
    }
  });

  return results;
};

/**
 * Export project data for backup
 */
export const exportProjectData = (project: IProject) => {
  return {
    ...project,
    exportedAt: Date.now(),
    version: "1.0",
  };
};

/**
 * Import and validate project data
 */
export const importProjectData = (data: any): IProject | null => {
  try {
    // Basic validation
    if (!data || typeof data !== "object") return null;
    if (!data.id || !data.title || !data.pages) return null;

    // Validate structure
    const errors = validateProject(data);
    if (errors.length > 0) return null;

    // Ensure all required fields exist
    const project: IProject = {
      id: data.id,
      title: data.title,
      description: data.description || "",
      ownerId: data.ownerId,
      pages: data.pages.map((page: any) => ({
        id: page.id,
        title: page.title,
        projectId: data.id,
        elements: page.elements || [],
        background: page.background || "#ffffff",
        size: page.size || DEFAULT_CANVAS_SIZE,
        order: page.order || 0,
        createdAt: page.createdAt || Date.now(),
        updatedAt: page.updatedAt || Date.now(),
      })),
      createdAt: data.createdAt || Date.now(),
      updatedAt: data.updatedAt || Date.now(),
    };

    return project;
  } catch (error) {
    console.error("Failed to import project data:", error);
    return null;
  }
};

