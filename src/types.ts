export interface BolnaClientOptions {
  /**
   * Your Bolna API key
   */
  apiKey: string;
  /**
   * Optional base URL for the API. Defaults to production API.
   */
  baseUrl?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  // Adjust based on the actual Bolna API response structure
}

// TODO: Add more types specific to the Bolna API domain
// export interface Agent {
//   id: string;
//   name: string;
// }
