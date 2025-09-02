// ============================================================================
// CANVAS STORAGE SERVICE
// ============================================================================

import type { ICanvasElement, ICanvasState, ID } from "../../types";
import { LocalStorageService } from "./localStorageService";

// Create storage service instance for canvas data
const canvasStorage = new LocalStorageService({
  key: "canvas",
  prefix: "whiteboard",
  version: "1.0",
});

// Storage keys
const CANVAS_ELEMENTS_KEY = "canvas_elements";
const CANVAS_STATE_KEY = "canvas_state";
const CANVAS_HISTORY_KEY = "canvas_history";

/**
 * Canvas storage service for temporary canvas data
 */
export class CanvasStorageService {
  /**
   * Save canvas elements for a specific page
   */
  static async saveCanvasElements(
    pageId: ID,
    elements: ICanvasElement[]
  ): Promise<boolean> {
    try {
      const key = `${CANVAS_ELEMENTS_KEY}_${pageId}`;
      return canvasStorage.set(key, elements);
    } catch (error) {
      console.error("Failed to save canvas elements:", error);
      return false;
    }
  }

  /**
   * Load canvas elements for a specific page
   */
  static async loadCanvasElements(pageId: ID): Promise<ICanvasElement[]> {
    try {
      const key = `${CANVAS_ELEMENTS_KEY}_${pageId}`;
      const elements = canvasStorage.get<ICanvasElement[]>(key);
      return elements || [];
    } catch (error) {
      console.error("Failed to load canvas elements:", error);
      return [];
    }
  }

  /**
   * Save canvas state (zoom, pan, etc.)
   */
  static async saveCanvasState(
    pageId: ID,
    state: Partial<ICanvasState>
  ): Promise<boolean> {
    try {
      const key = `${CANVAS_STATE_KEY}_${pageId}`;
      return canvasStorage.set(key, state);
    } catch (error) {
      console.error("Failed to save canvas state:", error);
      return false;
    }
  }

  /**
   * Load canvas state for a specific page
   */
  static async loadCanvasState(
    pageId: ID
  ): Promise<Partial<ICanvasState> | null> {
    try {
      const key = `${CANVAS_STATE_KEY}_${pageId}`;
      return canvasStorage.get<Partial<ICanvasState>>(key);
    } catch (error) {
      console.error("Failed to load canvas state:", error);
      return null;
    }
  }

  /**
   * Save canvas history for undo/redo
   */
  static async saveCanvasHistory(
    pageId: ID,
    history: ICanvasElement[][]
  ): Promise<boolean> {
    try {
      const key = `${CANVAS_HISTORY_KEY}_${pageId}`;
      // Limit history size to prevent storage overflow
      const limitedHistory = history.slice(-50); // Keep last 50 states
      return canvasStorage.set(key, limitedHistory);
    } catch (error) {
      console.error("Failed to save canvas history:", error);
      return false;
    }
  }

  /**
   * Load canvas history for a specific page
   */
  static async loadCanvasHistory(pageId: ID): Promise<ICanvasElement[][]> {
    try {
      const key = `${CANVAS_HISTORY_KEY}_${pageId}`;
      const history = canvasStorage.get<ICanvasElement[][]>(key);
      return history || [];
    } catch (error) {
      console.error("Failed to load canvas history:", error);
      return [];
    }
  }

  /**
   * Clear all canvas data for a specific page
   */
  static async clearPageData(pageId: ID): Promise<boolean> {
    try {
      const keys = [
        `${CANVAS_ELEMENTS_KEY}_${pageId}`,
        `${CANVAS_STATE_KEY}_${pageId}`,
        `${CANVAS_HISTORY_KEY}_${pageId}`,
      ];

      let success = true;
      keys.forEach((key) => {
        if (!canvasStorage.remove(key)) {
          success = false;
        }
      });

      return success;
    } catch (error) {
      console.error("Failed to clear page data:", error);
      return false;
    }
  }

  /**
   * Get storage info for canvas data
   */
  static getStorageInfo(): {
    totalPages: number;
    totalSize: number;
    pageInfo: Array<{ pageId: string; size: number; lastUpdated: number }>;
  } {
    try {
      const storageInfo = canvasStorage.getStorageInfo();
      const pageInfo: Array<{
        pageId: string;
        size: number;
        lastUpdated: number;
      }> = [];
      const pageIds = new Set<string>();

      // Extract page IDs from keys
      storageInfo.keys.forEach((keyInfo) => {
        const match = keyInfo.key.match(
          /^(canvas_elements|canvas_state|canvas_history)_(.+)$/
        );
        if (match) {
          pageIds.add(match[2]);
        }
      });

      // Calculate size per page
      pageIds.forEach((pageId) => {
        let pageSize = 0;
        let lastUpdated = 0;

        storageInfo.keys.forEach((keyInfo) => {
          if (keyInfo.key.includes(pageId)) {
            pageSize += keyInfo.size;
            lastUpdated = Math.max(lastUpdated, keyInfo.lastUpdated);
          }
        });

        pageInfo.push({ pageId, size: pageSize, lastUpdated });
      });

      return {
        totalPages: pageIds.size,
        totalSize: storageInfo.totalSize,
        pageInfo: pageInfo.sort((a, b) => b.lastUpdated - a.lastUpdated),
      };
    } catch (error) {
      console.error("Failed to get canvas storage info:", error);
      return { totalPages: 0, totalSize: 0, pageInfo: [] };
    }
  }

  /**
   * Clear all canvas storage data
   */
  static async clearAllData(): Promise<boolean> {
    try {
      return canvasStorage.clear();
    } catch (error) {
      console.error("Failed to clear all canvas data:", error);
      return false;
    }
  }
}
