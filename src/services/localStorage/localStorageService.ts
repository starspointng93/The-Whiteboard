// ============================================================================
// LOCAL STORAGE SERVICE
// ============================================================================

export interface IStorageConfig {
  key: string;
  prefix: string;
  version: string;
}

export interface IStorageMetadata {
  version: string;
  createdAt: number;
  updatedAt: number;
  size: number;
}

export interface IStorageItem<T> {
  data: T;
  metadata: IStorageMetadata;
}

export class LocalStorageService {
  private config: IStorageConfig;

  constructor(config: IStorageConfig) {
    this.config = config;
  }

  /**
   * Generate the full storage key with prefix
   */
  private getKey(key: string): string {
    return `${this.config.prefix}_${key}`;
  }

  /**
   * Generate metadata key for versioning and tracking
   */
  private getMetadataKey(key: string): string {
    return `${this.getKey(key)}_meta`;
  }

  /**
   * Check if localStorage is available
   */
  private isStorageAvailable(): boolean {
    try {
      const testKey = "__storage_test__";
      localStorage.setItem(testKey, "test");
      localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Set data with metadata and versioning
   */
  set<T>(key: string, value: T, options?: { compress?: boolean }): boolean {
    try {
      if (!this.isStorageAvailable()) {
        console.warn("localStorage is not available");
        return false;
      }

      const now = Date.now();
      const serializedValue = JSON.stringify(value);

      // Create metadata
      const metadata: IStorageMetadata = {
        version: this.config.version,
        createdAt: this.getMetadata(key)?.createdAt || now,
        updatedAt: now,
        size: serializedValue.length,
      };

      // Store data and metadata
      localStorage.setItem(this.getKey(key), serializedValue);
      localStorage.setItem(this.getMetadataKey(key), JSON.stringify(metadata));

      return true;
    } catch (error) {
      console.error(`Failed to set localStorage item (${key}):`, error);
      return false;
    }
  }

  /**
   * Get data with version checking
   */
  get<T>(key: string): T | null {
    try {
      if (!this.isStorageAvailable()) {
        console.warn("localStorage is not available");
        return null;
      }

      const item = localStorage.getItem(this.getKey(key));
      if (!item) return null;

      // Check version compatibility
      const metadata = this.getMetadata(key);
      if (metadata && metadata.version !== this.config.version) {
        console.warn(
          `Version mismatch for key ${key}. Expected: ${this.config.version}, Found: ${metadata.version}`
        );
        // Could implement migration logic here
      }

      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Failed to get localStorage item (${key}):`, error);
      return null;
    }
  }

  /**
   * Get data with metadata
   */
  getWithMetadata<T>(key: string): IStorageItem<T> | null {
    try {
      const data = this.get<T>(key);
      const metadata = this.getMetadata(key);

      if (data === null || !metadata) return null;

      return { data, metadata };
    } catch (error) {
      console.error(
        `Failed to get localStorage item with metadata (${key}):`,
        error
      );
      return null;
    }
  }

  /**
   * Get metadata for a key
   */
  getMetadata(key: string): IStorageMetadata | null {
    try {
      const metadataItem = localStorage.getItem(this.getMetadataKey(key));
      return metadataItem ? JSON.parse(metadataItem) : null;
    } catch (error) {
      console.error(`Failed to get metadata for key (${key}):`, error);
      return null;
    }
  }

  /**
   * Remove data and its metadata
   */
  remove(key: string): boolean {
    try {
      if (!this.isStorageAvailable()) {
        console.warn("localStorage is not available");
        return false;
      }

      localStorage.removeItem(this.getKey(key));
      localStorage.removeItem(this.getMetadataKey(key));
      return true;
    } catch (error) {
      console.error(`Failed to remove localStorage item (${key}):`, error);
      return false;
    }
  }

  /**
   * Check if a key exists
   */
  exists(key: string): boolean {
    try {
      return localStorage.getItem(this.getKey(key)) !== null;
    } catch (error) {
      console.error(`Failed to check if key exists (${key}):`, error);
      return false;
    }
  }

  /**
   * Get all keys with this service's prefix
   */
  getAllKeys(): string[] {
    try {
      const keys: string[] = [];
      const prefix = `${this.config.prefix}_`;

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefix) && !key.endsWith("_meta")) {
          keys.push(key.replace(prefix, ""));
        }
      }

      return keys;
    } catch (error) {
      console.error("Failed to get all keys:", error);
      return [];
    }
  }

  /**
   * Clear all data for this service
   */
  clear(): boolean {
    try {
      const keys = this.getAllKeys();
      let success = true;

      keys.forEach((key) => {
        if (!this.remove(key)) {
          success = false;
        }
      });

      return success;
    } catch (error) {
      console.error("Failed to clear localStorage:", error);
      return false;
    }
  }

  /**
   * Get storage usage information for this service
   */
  getStorageInfo(): {
    totalKeys: number;
    totalSize: number;
    keys: Array<{ key: string; size: number; lastUpdated: number }>;
  } {
    try {
      const keys = this.getAllKeys();
      let totalSize = 0;
      const keyInfo: Array<{ key: string; size: number; lastUpdated: number }> =
        [];

      keys.forEach((key) => {
        const metadata = this.getMetadata(key);
        if (metadata) {
          totalSize += metadata.size;
          keyInfo.push({
            key,
            size: metadata.size,
            lastUpdated: metadata.updatedAt,
          });
        }
      });

      return {
        totalKeys: keys.length,
        totalSize,
        keys: keyInfo.sort((a, b) => b.lastUpdated - a.lastUpdated),
      };
    } catch (error) {
      console.error("Failed to get storage info:", error);
      return { totalKeys: 0, totalSize: 0, keys: [] };
    }
  }

  /**
   * Export all data for backup
   */
  exportData(): Record<string, any> {
    try {
      const keys = this.getAllKeys();
      const exportData: Record<string, any> = {};

      keys.forEach((key) => {
        const item = this.getWithMetadata(key);
        if (item) {
          exportData[key] = item;
        }
      });

      return {
        version: this.config.version,
        exportedAt: Date.now(),
        data: exportData,
      };
    } catch (error) {
      console.error("Failed to export data:", error);
      return {};
    }
  }

  /**
   * Import data from backup
   */
  importData(backupData: any, options?: { overwrite?: boolean }): boolean {
    try {
      if (!backupData || !backupData.data) {
        console.error("Invalid backup data format");
        return false;
      }

      const { overwrite = false } = options || {};
      let success = true;

      Object.entries(backupData.data).forEach(([key, item]: [string, any]) => {
        if (!overwrite && this.exists(key)) {
          console.warn(`Key ${key} already exists, skipping`);
          return;
        }

        if (item && item.data) {
          if (!this.set(key, item.data)) {
            success = false;
          }
        }
      });

      return success;
    } catch (error) {
      console.error("Failed to import data:", error);
      return false;
    }
  }

  /**
   * Migrate data from old version
   */
  migrate(
    migrationFn: (key: string, data: any, version: string) => any
  ): boolean {
    try {
      const keys = this.getAllKeys();
      let success = true;

      keys.forEach((key) => {
        const item = this.getWithMetadata(key);
        if (item && item.metadata.version !== this.config.version) {
          try {
            const migratedData = migrationFn(
              key,
              item.data,
              item.metadata.version
            );
            if (!this.set(key, migratedData)) {
              success = false;
            }
          } catch (error) {
            console.error(`Failed to migrate key ${key}:`, error);
            success = false;
          }
        }
      });

      return success;
    } catch (error) {
      console.error("Failed to run migration:", error);
      return false;
    }
  }
}
