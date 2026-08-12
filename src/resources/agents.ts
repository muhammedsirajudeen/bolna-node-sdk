import { HttpUtils } from "../core/http.js";
import { ApiResponse, AgentV2, CreateAgentRequest } from "../types/index.js";

export class AgentClient {
  constructor(private http: HttpUtils) {}

  /**
   * Retrieve an agent by ID
   * @param agentId Unique identifier for the agent
   */
  async getAgent(agentId: string): Promise<AgentV2> {
    return this.http.request<AgentV2>(`/${this.http.apiVersion}/agent/${agentId}`);
  }

  /**
   * Create a new agent
   * @param payload The agent configuration and prompts
   */
  async createAgent(payload: CreateAgentRequest): Promise<AgentV2> {
    return this.http.request<AgentV2>(`/${this.http.apiVersion}/agent`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  /**
   * Example method to get some resource
   * Replace this with actual Bolna API methods
   */
  async ping(): Promise<ApiResponse<{ status: string }>> {
    return this.http.request<{ data: { status: string } }>('/ping');
  }
}