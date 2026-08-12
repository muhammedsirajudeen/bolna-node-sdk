import { describe, it, expect, vi } from 'vitest';
import { BolnaClient } from '../src/client.js';

// Mock the global fetch
global.fetch = vi.fn();

describe('BolnaClient', () => {
  it('should initialize with an API key via constructor', () => {
    const client = new BolnaClient({ apiKey: 'test_key' });
    expect(client).toBeInstanceOf(BolnaClient);
  });

  it('should initialize with an API key via initialise method', () => {
    const client = new BolnaClient();
    client.initialise({ apiKey: 'test_key' });
    expect(client).toBeInstanceOf(BolnaClient);
  });

  it('should throw if request is made without initialization', async () => {
    const client = new BolnaClient();
    await expect(client.agents.ping()).rejects.toThrow(/not initialized/);
  });

  it('should get agent execution details', async () => {
    const mockResponse = { 
      id: 'exec_123', 
      agent_id: 'agent_123',
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2023-01-01T00:01:00Z',
      status: 'completed',
      cost: 0.05
    };
    
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const result = await client.agents.getAgentExecution('agent_123', 'exec_123');

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/v2/agent/agent_123/execution/exec_123',
      expect.objectContaining({
        headers: expect.any(Headers),
      })
    );
    expect(result).toEqual(mockResponse);
  });

  it('should list all agent executions without parameters', async () => {
    const mockResponse = [{ id: 'exec_123', agent_id: 'agent_123', status: 'completed' }];
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const result = await client.agents.getAllAgentExecutions('agent_123');

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/v2/agent/agent_123/executions',
      expect.objectContaining({
        headers: expect.any(Headers),
      })
    );
    expect(result).toEqual(mockResponse);
  });

  it('should list all agent executions with parameters', async () => {
    const mockResponse = [{ id: 'exec_123', agent_id: 'agent_123', status: 'completed' }];
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const result = await client.agents.getAllAgentExecutions('agent_123', { page: 1, limit: 10, status: 'completed' });

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/v2/agent/agent_123/executions?page=1&limit=10&status=completed',
      expect.objectContaining({
        headers: expect.any(Headers),
      })
    );
    expect(result).toEqual(mockResponse);
  });

  it('should make a deleteAgent request correctly', async () => {
    const mockDeleteResponse = { message: 'success', state: 'deleted' };
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockDeleteResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const result = await client.agents.deleteAgent('existing_agent_123');

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/v2/agent/existing_agent_123',
      expect.objectContaining({
        method: 'DELETE',
        headers: expect.any(Headers),
      })
    );
    expect(result).toEqual(mockDeleteResponse);
  });

  it('should make a stopAgentCalls request correctly', async () => {
    const mockStopResponse = { stopped_executions: ['c8098ad0-29f6-456d-1234-7b93ad224059'] };
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockStopResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const result = await client.agents.stopAgentCalls('existing_agent_123');

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/v2/agent/existing_agent_123/stop',
      expect.objectContaining({
        method: 'POST',
        headers: expect.any(Headers),
      })
    );
    expect(result).toEqual(mockStopResponse);
  });

  it('should make a ping request correctly', async () => {
    const mockResponse = { data: { status: 'ok' } };
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const result = await client.agents.ping();

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/ping',
      expect.objectContaining({
        headers: expect.any(Headers),
      })
    );
    expect(result).toEqual(mockResponse);
  });

  it('should make a getAgent request correctly', async () => {
    const mockAgentResponse = { id: 'test_agent_123', agent_name: 'Test Agent' };
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockAgentResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const result = await client.agents.getAgent('test_agent_123');

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/v2/agent/test_agent_123',
      expect.objectContaining({
        headers: expect.any(Headers),
      })
    );
    expect(result).toEqual(mockAgentResponse);
  });

  it('should make a createAgent request correctly', async () => {
    const mockAgentResponse = { id: 'new_agent_123', agent_name: 'New Agent' };
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockAgentResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const payload = {
      agent_config: { agent_name: 'New Agent' }
    };
    const result = await client.agents.createAgent(payload);

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/v2/agent',
      expect.objectContaining({
        method: 'POST',
        headers: expect.any(Headers),
        body: JSON.stringify(payload),
      })
    );
    expect(result).toEqual(mockAgentResponse);
  });

  it('should make an updateAgent request correctly', async () => {
    const mockUpdateResponse = { agent_id: 'existing_agent_123', status: 'updated' };
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockUpdateResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const payload = {
      agent_config: { agent_name: 'Updated Agent' }
    };
    const result = await client.agents.updateAgent('existing_agent_123', payload);

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/v2/agent/existing_agent_123',
      expect.objectContaining({
        method: 'PUT',
        headers: expect.any(Headers),
        body: JSON.stringify(payload),
      })
    );
    expect(result).toEqual(mockUpdateResponse);
  });

  it('should make a patchAgent request correctly', async () => {
    const mockPatchResponse = { message: 'success', state: 'updated' };
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockPatchResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const payload = {
      agent_config: { telephony_provider: 'sip-trunk' }
    };
    const result = await client.agents.patchAgent('existing_agent_123', payload);

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/v2/agent/existing_agent_123',
      expect.objectContaining({
        method: 'PATCH',
        headers: expect.any(Headers),
        body: JSON.stringify(payload),
      })
    );
    expect(result).toEqual(mockPatchResponse);
  });

  it('should make a listAgents request correctly', async () => {
    const mockListResponse = [
      { id: 'agent_1', agent_name: 'Agent 1' },
      { id: 'agent_2', agent_name: 'Agent 2' }
    ];
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockListResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const result = await client.agents.listAgents();

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.ai/v2/agent/all',
      expect.objectContaining({
        headers: expect.any(Headers),
      })
    );
    expect(result).toEqual(mockListResponse);
  });
});
