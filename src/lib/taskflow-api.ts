import { taskflowConfig } from './taskflow-config';
import { useTaskflowAuth } from '@/store/taskflow-auth';

const API_BASE_URL = taskflowConfig.apiBaseUrl;

export class ApiError extends Error {
  status: number;
  data: any;

  constructor(status: number, message: string, data?: any) {
    super(message);
    this.status = status;
    this.data = data;
    this.name = 'ApiError';
  }
}

async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
  const token = useTaskflowAuth.getState().token;
  
  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');
  
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorData;
    try {
      errorData = await response.json();
    } catch (e) {
      errorData = { message: response.statusText };
    }
    
    // Auto logout on 401
    if (response.status === 401) {
      useTaskflowAuth.getState().logout();
    }
    
    throw new ApiError(response.status, errorData.message || 'API Error', errorData);
  }

  // Handle empty responses
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export const taskflowApi = {
  auth: {
    register: (data: any) => fetchWithAuth('/api/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    login: (data: any) => fetchWithAuth('/api/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    getMe: () => fetchWithAuth('/api/auth/me', { method: 'GET' }),
  },
  tasks: {
    getAll: () => fetchWithAuth('/api/tasks', { method: 'GET' }),
    getStats: () => fetchWithAuth('/api/tasks/stats', { method: 'GET' }),
    getById: (id: string) => fetchWithAuth(`/api/tasks/${id}`, { method: 'GET' }),
    create: (data: any) => fetchWithAuth('/api/tasks', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => fetchWithAuth(`/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => fetchWithAuth(`/api/tasks/${id}`, { method: 'DELETE' }),
  }
};
