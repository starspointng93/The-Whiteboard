export interface IStorageConfig {
  key: string;
  prefix: string;
  version: string;
}

export class LocalStorageService {
  private config: IStorageConfig;

  constructor(config: IStorageConfig) {
    this.config = config;
  }
  private getKey(key: string): string {
    return `${this.config.prefix}_${key}`;
  }
  set<T>(key: string, value: T): boolean {
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(this.getKey(key), serializedValue);
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(this.getKey(key));
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  remove(key: string): boolean {
    try {
      localStorage.removeItem(this.getKey(key));
      return true;
    } catch (error) {
      console.error("LocalStorage remove error:", error);
      return false;
    }
  }
}
