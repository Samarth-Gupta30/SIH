import { ENV_CONFIG } from '../../config/env';
import { ApiResponse, ApiErrorResponse } from '../../types';

export class ApiError extends Error {
  statusCode: number;
  code: string;
  details?: any;

  constructor(message: string, statusCode: number = 500, code: string = 'API_ERROR', details?: any) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

interface RequestOptions extends RequestInit {
  timeoutMs?: number;
  params?: Record<string, string | number | boolean | undefined>;
}

export class ApiClient {
  private baseUrl: string;
  private isMockMode: boolean;

  constructor(baseUrl: string = ENV_CONFIG.apiBaseUrl, isMockMode: boolean = ENV_CONFIG.useMockApi) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.isMockMode = isMockMode;
  }

  get isMock(): boolean {
    return this.isMockMode;
  }

  setMockMode(enabled: boolean) {
    this.isMockMode = enabled;
  }

  private buildUrl(path: string, params?: Record<string, string | number | boolean | undefined>): string {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const url = new URL(`${this.baseUrl}${cleanPath}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    return url.toString();
  }

  async request<T>(path: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
    const { timeoutMs = 10000, params, ...fetchOptions } = options;
    const fullUrl = this.buildUrl(path, params);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(fetchOptions.headers || {}),
    };

    try {
      const response = await fetch(fullUrl, {
        ...fetchOptions,
        headers,
        signal: controller.signal,
      });

      clearTimeout(timer);

      let responseData: any;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }

      if (!response.ok) {
        const errorData = responseData as ApiErrorResponse;
        const message = errorData?.error?.message || `HTTP ${response.status}: Request failed`;
        const code = errorData?.error?.code || `HTTP_${response.status}`;
        throw new ApiError(message, response.status, code, errorData?.error?.details);
      }

      // If backend returns enveloped ApiResponse
      if (responseData && typeof responseData === 'object' && 'data' in responseData) {
        return responseData as ApiResponse<T>;
      }

      // Wrap standard response
      return {
        success: true,
        data: responseData as T,
        timestamp: new Date().toISOString(),
      };
    } catch (err: any) {
      clearTimeout(timer);

      if (err instanceof ApiError) {
        throw err;
      }

      if (err.name === 'AbortError') {
        throw new ApiError('Request timed out. Please check your network connection or server status.', 408, 'TIMEOUT');
      }

      throw new ApiError(
        err.message || 'Unable to connect to SmartPark AI backend service.',
        0,
        'NETWORK_ERROR'
      );
    }
  }

  async get<T>(path: string, params?: Record<string, string | number | boolean | undefined>, options: RequestOptions = {}): Promise<ApiResponse<T>> {
    return this.request<T>(path, { ...options, method: 'GET', params });
  }

  async post<T>(path: string, body?: any, options: RequestOptions = {}): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async put<T>(path: string, body?: any, options: RequestOptions = {}): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async patch<T>(path: string, body?: any, options: RequestOptions = {}): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async delete<T>(path: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
    return this.request<T>(path, { ...options, method: 'DELETE' });
  }
}

export const apiClient = new ApiClient();
