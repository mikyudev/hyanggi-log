/**
 * Shared HTTP client for the FE project.
 *
 * 모든 API 요청은 이 client를 통해 이루어집니다.
 * BASE_URL은 환경 변수로 관리합니다.
 * Authorization 헤더는 현재 accessToken을 자동으로 주입합니다.
 * Handles JSON and FormData request bodies.
 * Surfaces backend `message` values as thrown errors when possible.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

let accessToken: string | null = null;

type RequestOptions = Omit<RequestInit, "body" | "headers"> & {
  auth?: boolean;
  body?: unknown;
  headers?: HeadersInit;
};

export function setApiAccessToken(token: string | null) {
  accessToken = token;
}

function isFormData(value: unknown): value is FormData {
  return typeof FormData !== "undefined" && value instanceof FormData;
}

async function parseResponseBody<T>(
  response: Response,
): Promise<T | undefined> {
  if (response.status === 204) {
    return undefined;
  }

  const text = await response.text();
  if (!text) {
    return undefined;
  }

  const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
  if (contentType.includes("application/json")) {
    return JSON.parse(text) as T;
  }

  return text as T;
}

async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { auth = true, body, headers, ...rest } = options;
  const requestHeaders = new Headers(headers);
  const hasFormDataBody = isFormData(body);

  if (
    !hasFormDataBody &&
    body !== undefined &&
    !requestHeaders.has("Content-Type")
  ) {
    requestHeaders.set("Content-Type", "application/json");
  }

  // 순환 참조 방지를 위해 dynamic import로 store에서 토큰 읽기
  if (auth && !accessToken) {
    const { useAppStore } = await import("../store");
    accessToken = useAppStore.getState().accessToken;
  }

  if (auth && accessToken && !requestHeaders.has("Authorization")) {
    requestHeaders.set("Authorization", `Bearer ${accessToken}`);
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...rest,
    headers: requestHeaders,
    body:
      body === undefined
        ? undefined
        : hasFormDataBody
          ? body
          : JSON.stringify(body),
  });

  const payload = await parseResponseBody<{ message?: string } & T>(response);

  if (!response.ok) {
    const message =
      payload &&
      typeof payload === "object" &&
      "message" in payload &&
      typeof payload.message === "string"
        ? payload.message
        : `HTTP ${response.status}: ${response.statusText}`;

    throw new Error(message);
  }

  return payload as T;
}

export const apiClient = {
  get: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { method: "GET", ...options }),

  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { method: "POST", body, ...options }),

  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { method: "PUT", body, ...options }),

  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { method: "PATCH", body, ...options }),

  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { method: "DELETE", ...options }),
};
