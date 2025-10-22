import type { InsertConfiguration, Configuration } from "@shared/schema";

// Interface for storage operations
export interface IStorage {
  // Configuration methods
  getConfiguration(userId: string): Promise<Configuration | undefined>;
  setConfiguration(config: InsertConfiguration): Promise<Configuration>;
}

// In-memory storage implementation
export class MemStorage implements IStorage {
  private configurations: Map<string, Configuration> = new Map();
  private configId = 1;

  async getConfiguration(userId: string): Promise<Configuration | undefined> {
    return this.configurations.get(userId);
  }

  async setConfiguration(config: InsertConfiguration): Promise<Configuration> {
    const configuration: Configuration = {
      id: this.configId++,
      userId: config.userId || "default",
      apiUrl: config.apiUrl,
      apiKey: config.apiKey,
      instance: config.instance,
      updatedAt: new Date(),
    };
    
    this.configurations.set(configuration.userId, configuration);
    return configuration;
  }
}

export const storage: IStorage = new MemStorage();
