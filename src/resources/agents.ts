import { HttpUtils } from "../core/http.js";
import { ApiResponse, AgentV2, CreateAgentRequest, UpdateAgentRequest, PatchAgentRequest, AgentExecution, ListExecutionsParams } from "../types/index.js";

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
   * Update an existing agent
   * @param agentId Unique identifier for the agent
   * @param payload The agent configuration and prompts to update
   */
  async updateAgent(agentId: string, payload: UpdateAgentRequest): Promise<{ agent_id: string; status: string }> {
    return this.http.request<{ agent_id: string; status: string }>(`/${this.http.apiVersion}/agent/${agentId}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  }

  /**
   * Partially update an existing agent
   * @param agentId Unique identifier for the agent
   * @param payload The partial agent configuration and prompts to update
   */
  async patchAgent(agentId: string, payload: PatchAgentRequest): Promise<{ message: string; state: string }> {
    return this.http.request<{ message: string; state: string }>(`/${this.http.apiVersion}/agent/${agentId}`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    });
  }

  /**
   * List all Voice AI agents under the account
   */
  async listAgents(): Promise<AgentV2[]> {
    return this.http.request<AgentV2[]>(`/${this.http.apiVersion}/agent/all`);
  }

  /**
   * Retrieve specific execution details of an agent
   * @param agentId The unique identifier of the agent
   * @param executionId The unique identifier of the execution
   */
  async getAgentExecution(agentId: string, executionId: string): Promise<AgentExecution> {
    return this.http.request<AgentExecution>(`/${this.http.apiVersion}/agent/${agentId}/execution/${executionId}`);
  }

  /**
   * List all executions for a given agent
   * @param agentId The unique identifier of the agent
   * @param params Pagination and filtering parameters
   */
  async getAllAgentExecutions(agentId: string, params?: ListExecutionsParams): Promise<AgentExecution[]> {
    let query = '';
    if (params) {
      const searchParams = new URLSearchParams();
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      }
      const queryString = searchParams.toString();
      if (queryString) {
        query = `?${queryString}`;
      }
    }
    return this.http.request<AgentExecution[]>(`/${this.http.apiVersion}/agent/${agentId}/executions${query}`);
  }


  /**
   * Delete an existing agent and all its associated data
   * @param agentId The unique identifier of the agent
   */
  async deleteAgent(agentId: string): Promise<{ message: string; state: string }> {
    return this.http.request<{ message: string; state: string }>(`/${this.http.apiVersion}/agent/${agentId}`, {
      method: 'DELETE'
    });
  }

  /**
   * Stop all queued calls for a specific agent
   * @param agentId The unique identifier of the agent
   */
  async stopAgentCalls(agentId: string): Promise<{ stopped_executions: string[] }> {
    return this.http.request<{ stopped_executions: string[] }>(`/${this.http.apiVersion}/agent/${agentId}/stop`, {
      method: 'POST'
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