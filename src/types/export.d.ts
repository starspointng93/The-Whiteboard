// ============================================================================
// EXPORT TYPES
// ============================================================================

import { ID } from "./common";

export type ExportFormat = "svg" | "png" | "jpg" | "pdf" | "pptx";

export interface IExportOptions {
  format: ExportFormat;
  quality?: number; // for jpg/png
  scale?: number; // for bitmap exports
  pages?: ID[]; // specific pages to export
  includeBackground?: boolean;
}

