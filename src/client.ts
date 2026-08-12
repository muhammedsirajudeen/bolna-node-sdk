import { AgentClient } from "./agent";
import { BolnaClientOptions } from "./types";

export class BolnaClient extends AgentClient {
  protected apiKey?: string;
  protected baseUrl: string;

  constructor(options?: Partial<BolnaClientOptions>) {
    super();
    this.apiKey = options?.apiKey;
    this.baseUrl = options?.baseUrl || 'https://api.bolna.dev/v1'; // Adjust default URL as needed
  }

  /**
   * Initializes the client with the API key and other options
   */
  initialise(options: BolnaClientOptions) {
    if (!options.apiKey) {
      throw new Error('API key is required to initialize BolnaClient');
    }
    this.apiKey = options.apiKey;
    if (options.baseUrl) {
      this.baseUrl = options.baseUrl;
    }
  }
  // TODO: Add actual API methods here
  // e.g. async createAgent(config: AgentConfig): Promise<Agent> { ... }
}
