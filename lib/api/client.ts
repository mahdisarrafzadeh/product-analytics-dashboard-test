import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

import { handleApiError } from "./error-handler";
import { RequestConfig } from "./types";

export type ApiClientConfig = {
  baseURL: string;
  timeout?: number;
  headers?: Record<string, string>;
};

export type ApiClient = {
  get: <T>(url: string, config?: RequestConfig) => Promise<T>;
  post: <T, D = unknown>(
    url: string,
    data?: D,
    config?: RequestConfig,
  ) => Promise<T>;
  put: <T, D = unknown>(
    url: string,
    data?: D,
    config?: RequestConfig,
  ) => Promise<T>;
  patch: <T, D = unknown>(
    url: string,
    data?: D,
    config?: RequestConfig,
  ) => Promise<T>;
  delete: <T>(url: string, config?: RequestConfig) => Promise<T>;
  getInstance: () => AxiosInstance;
};

export function createApiClient(config: ApiClientConfig): ApiClient {
  const instance = axios.create({
    baseURL: config.baseURL,
    timeout: config.timeout || 30000,
    headers: {
      "Content-Type": "application/json",
      ...config.headers,
    },
  });

  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      return config;
    },
    (error: unknown) => {
      return Promise.reject(error);
    },
  );

  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    (error: unknown) => {
      return Promise.reject(error);
    },
  );

  async function get<T>(url: string, config?: RequestConfig): Promise<T> {
    try {
      const response = await instance.get<T>(url, config as AxiosRequestConfig);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  }

  async function post<T, D = unknown>(
    url: string,
    data?: D,
    config?: RequestConfig,
  ): Promise<T> {
    try {
      const response = await instance.post<T>(
        url,
        data,
        config as AxiosRequestConfig,
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  }

  async function put<T, D = unknown>(
    url: string,
    data?: D,
    config?: RequestConfig,
  ): Promise<T> {
    try {
      const response = await instance.put<T>(
        url,
        data,
        config as AxiosRequestConfig,
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  }

  async function patch<T, D = unknown>(
    url: string,
    data?: D,
    config?: RequestConfig,
  ): Promise<T> {
    try {
      const response = await instance.patch<T>(
        url,
        data,
        config as AxiosRequestConfig,
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  }

  async function deleteRequest<T>(
    url: string,
    config?: RequestConfig,
  ): Promise<T> {
    try {
      const response = await instance.delete<T>(
        url,
        config as AxiosRequestConfig,
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  }

  function getInstance(): AxiosInstance {
    return instance;
  }

  return {
    get,
    post,
    put,
    patch,
    delete: deleteRequest,
    getInstance,
  };
}

export const apiClient = createApiClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com",
  timeout: 30000,
});
