// ============================================================================
// PROJECT & PAGE TYPES
// ============================================================================

import { ID, Timestamp, Size, Color } from "./common";
import { ICanvasElement } from "./canvas";

export interface IProject {
  id: ID;
  title: string;
  description?: string;
  ownerId: ID;
  pages: IPage[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
  thumbnail?: string; // base64 or url
}

export interface IPage {
  id: ID;
  title: string;
  projectId: ID;
  elements: ICanvasElement[];
  background: Color;
  size: Size;
  order: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface IProjectState {
  projects: IProject[];
  currentProject: IProject | null;
  currentPageId: ID | null;
  isLoading: boolean;
  error: string | null;
}
