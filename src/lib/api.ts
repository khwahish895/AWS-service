/**
 * API service for interacting with the backend.
 */

const getAuthToken = () => localStorage.getItem('fintrack_token');

export const api = {
  async request(endpoint: string, options: RequestInit = {}) {
    const token = getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers,
    };

    const response = await fetch(endpoint, { ...options, headers });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Something went wrong');
    }

    return response.json();
  },

  auth: {
    login: (credentials: any) => api.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  },

  dashboard: {
    getStats: () => api.request('/api/dashboard/stats'),
    getTransactions: () => api.request('/api/dashboard/transactions'),
  }
};
