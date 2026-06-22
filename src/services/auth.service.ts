import { apiRequest } from '../lib/api.js';
import type { AuthResponse } from '../types/api.js';

export async function login(email: string, password: string) {
  const data = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
  return data;
}

export async function register(firstName: string, lastName: string, email: string, password: string) {
  const data = await apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: { firstName, lastName, email, password },
  });
  return data;
}

export async function logout() {
  try {
    await apiRequest<void>('/auth/logout', { method: 'POST' });
  } catch {
    // Even if the request fails, we should redirect
  }
  window.location.href = '/auth/sign-in';
}
