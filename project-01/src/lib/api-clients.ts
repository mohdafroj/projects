import axios, { AxiosError, AxiosInstance, AxiosResponse, isAxiosError, InternalAxiosRequestConfig } from "axios";

declare module "axios" {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}

// Access token in memory
let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

const requestInterceptor = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  if (accessToken) {
    config.headers?.set("Authorization", `Bearer ${accessToken}`);
  }
  return config;
};

// --- Common response interceptor ---
const responseInterceptor = {
  success: (response: AxiosResponse): AxiosResponse => response,
  error: async (error: AxiosError): Promise<never> => {
    const originalRequest: InternalAxiosRequestConfig = error.config as InternalAxiosRequestConfig;
    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      !originalRequest.url?.includes("/auth/login") &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;
      try {
        const csrf_token = document.cookie
          .split("; ")
          .find(row => row.startsWith(`csrf_token=`));
        const x_csrf_token = csrf_token?.split('csrf_token=')?.[1] || null;
        if (!x_csrf_token) return Promise.reject(error);
        const response = await AuthClient.post("/auth/refresh", {}, { headers: { 'X-CSRF-Token': x_csrf_token } });

        const newToken = response.data.access_token;

        setAccessToken(newToken);

        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        return AuthClient(originalRequest);

      } catch (refreshError) {
        setAccessToken(null);
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
};

const createClient = (baseURL: string): AxiosInstance => {
  const client = axios.create({
    baseURL: baseURL ?? "http://localhost:8000/api/v1",
    withCredentials: true,
    headers: { "Content-Type": "application/json", Accept: "application/json", },
  });

  client.interceptors.request.use(requestInterceptor);
  client.interceptors.response.use(
    responseInterceptor.success,
    responseInterceptor.error
  );

  return client;
};

const AuthClient = createClient(import.meta.env.VITE_AUTH_BASE_URL);

export { isAxiosError, AuthClient };