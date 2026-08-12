import { ApiResponse } from "./types";

export class HttpUtils {
    protected apiKey?: string;
    protected baseUrl: string = 'https://api.bolna.dev/v1';

    /**
     * Internal method to handle HTTP requests
     */
    protected async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
        if (!this.apiKey) {
            throw new Error('BolnaClient is not initialized. Please call initialise() with your API key.');
        }
        const url = `${this.baseUrl}${endpoint}`;

        const headers = new Headers(options.headers);
        headers.set('Authorization', `Bearer ${this.apiKey}`);
        headers.set('Content-Type', 'application/json');

        const response = await fetch(url, {
            ...options,
            headers,
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(`API Error ${response.status}: ${errorData.message || response.statusText}`);
        }

        return response.json();
    }

    /**
     * Example method to get some resource
     * Replace this with actual Bolna API methods
     */
    async ping(): Promise<ApiResponse<{ status: string }>> {
        return this.request<{ data: { status: string } }>('/ping');
    }
}