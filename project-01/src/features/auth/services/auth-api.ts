import { isAxiosError, AuthClient, setAccessToken } from "@/lib/api-clients";
import type { User } from "../types/auth-types";

export interface LoginPayload { username: string; password: string, captcha_id: string, captcha_code: string }
export interface LoginResponse { access_token: string; token_type: string; user: User }
export interface APIResponse { data: any; message: string; status: boolean; error?: string; }

export interface CaptchaResponse {
  img: string;
  id: string;
}

export async function captchaRequest(): Promise<CaptchaResponse> {
  const { data, headers } = await AuthClient.get<CaptchaResponse, any>("/auth/captcha", {
    responseType: "blob", // Important to handle image data correctly
  });
  return { img: URL.createObjectURL(data), id: headers["x-captcha-id"] || 0 };
}

export async function loginRequest(payload: LoginPayload) {
  try {
    const response = await AuthClient.post<LoginResponse>("/auth/login", payload);
    setAccessToken(response.data.access_token);
    return response.data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      console.error("Login request failed:", error.response.data);
      throw new Error(error.response.data.message || error.response.data.errors?.[0] || "Login request failed");
    }
    throw error instanceof Error ? error : new Error("Something went wrong during login request");
  }
}

export async function profileRequest() {
  try {
    const response = await AuthClient.get<User>("/users/me");
    return response.data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      console.error("Profile request failed:", error.response.data);
      throw new Error(error.response.data.message || error.response.data.errors?.[0] || "Profile request failed");
    }
    throw error instanceof Error ? error : new Error("Something went wrong during profile request");
  }
}

export async function logoutRequest() {
  const csrf_token = document.cookie
    .split("; ")
    .find(row => row.startsWith(`csrf_token=`));
  const x_csrf_token = csrf_token?.split('csrf_token=')?.[1] || null;
  return await AuthClient.post<APIResponse>("/auth/logout", {}, { headers: { 'X-CSRF-Token': x_csrf_token } });
}
