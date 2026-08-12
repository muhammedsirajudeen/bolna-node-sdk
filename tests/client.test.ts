import { describe, it, expect, vi } from 'vitest';
import { BolnaClient } from '../src/client';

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

  it('should make a ping request correctly', async () => {
    const mockResponse = { data: { status: 'ok' } };
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const client = new BolnaClient({ apiKey: 'test_key' });
    const result = await client.agents.ping();

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bolna.dev/v1/ping',
      expect.objectContaining({
        headers: expect.any(Headers),
      })
    );
    expect(result).toEqual(mockResponse);
  });
});
