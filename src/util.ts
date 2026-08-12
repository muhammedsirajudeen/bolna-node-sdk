export class HttpUtils {
    private apiKey?: string;
    private baseUrl: string;
    public apiVersion: string;

    constructor(apiKey?: string, baseUrl: string = 'https://api.bolna.ai', apiVersion: string = 'v2') {
        this.apiKey = apiKey;
        this.baseUrl = baseUrl;
        this.apiVersion = apiVersion;
    }

    setApiKey(apiKey: string) {
        this.apiKey = apiKey;
    }

    setBaseUrl(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    setApiVersion(apiVersion: string) {
        this.apiVersion = apiVersion;
    }

    /**
     * Internal method to handle HTTP requests
     */
    async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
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
}