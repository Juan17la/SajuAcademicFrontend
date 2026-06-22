import { snakeToCamel, camelToSnake } from './transform.js';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/v1';

interface RequestOptions extends RequestInit {
  body?: any;
}

class ApiError extends Error {
  constructor(
    public status: number,
    public message: string,
    public data?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

let isRefreshing = false;
let refreshPromise: Promise<boolean> | null = null;

async function refreshAccessToken(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function apiRequest<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  let body = options.body;
  if (body && typeof body === 'object' && !(body instanceof FormData)) {
    body = JSON.stringify(camelToSnake(body));
  }

  const response = await fetch(url, {
    ...options,
    headers,
    body,
    credentials: 'include',
  });

  // Handle 401 - try to refresh token
  if (response.status === 401) {
    if (!isRefreshing) {
      isRefreshing = true;
      refreshPromise = refreshAccessToken();
    }

    const refreshed = await refreshPromise;
    isRefreshing = false;
    refreshPromise = null;

    if (refreshed) {
      const retryResponse = await fetch(url, {
        ...options,
        headers,
        body,
        credentials: 'include',
      });

      if (!retryResponse.ok) {
        const errorData = await retryResponse.json().catch(() => ({}));
        throw new ApiError(retryResponse.status, errorData.message || `Request failed: ${retryResponse.status}`, errorData);
      }

      const data = await retryResponse.json().catch(() => ({}));
      return snakeToCamel(data);
    } else {
      window.location.href = '/auth/sign-in';
      throw new ApiError(401, 'Session expired. Please sign in again.');
    }
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(response.status, errorData.message || `Request failed: ${response.status}`, errorData);
  }

  const data = await response.json().catch(() => ({}));
  return snakeToCamel(data);
}

export { ApiError };
