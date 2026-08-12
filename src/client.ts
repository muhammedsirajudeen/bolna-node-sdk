import { AgentClient } from "./resources/agents.js";
import { HttpUtils } from "./core/http.js";
import { BolnaClientOptions } from "./types/index.js";

export class BolnaClient {
  public agents: AgentClient;
  private http: HttpUtils;

  constructor(options?: Partial<BolnaClientOptions>) {
    this.http = new HttpUtils(options?.apiKey, options?.baseUrl, options?.apiVersion);
    this.agents = new AgentClient(this.http);
  }

  /**
   * Initializes the client with the API key and other options
   */
  initialise(options: BolnaClientOptions) {
    if (!options.apiKey) {
      throw new Error('API key is required to initialize BolnaClient');
    }
    this.http.setApiKey(options.apiKey);
    if (options.baseUrl) {
      this.http.setBaseUrl(options.baseUrl);
    }
    if (options.apiVersion) {
      this.http.setApiVersion(options.apiVersion);
    }
  }
}
