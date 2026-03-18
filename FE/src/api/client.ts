/**
 * HTTP 클라이언트 기본 설정
 *
 * 모든 API 요청은 이 client를 통해 이루어집니다.
 * BASE_URL은 환경 변수로 관리합니다.
 * Authorization 헤더는 Zustand store의 accessToken을 자동으로 주입합니다.
 *
 * 사용 예:
 *   import { apiClient } from './client';
 *   const data = await apiClient.get('/perfume');
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, headers, ...rest } = options;

  // 순환 참조 방지를 위해 dynamic import로 store에서 토큰 읽기
  const { useAppStore } = await import('../store');
  const token = useAppStore.getState().accessToken;
  const authHeader: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

  const isFormData = body instanceof FormData;
  const contentTypeHeader: Record<string, string> = isFormData
    ? {}
    : { 'Content-Type': 'application/json; charset=utf-8' };

  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      // FormData일 때는 Content-Type 생략 (브라우저가 boundary 포함해서 자동 설정)
      ...contentTypeHeader,
      ...authHeader,
      ...(headers as Record<string, string>),
    },
    body: isFormData ? body : body !== undefined ? JSON.stringify(body) : undefined,
    ...rest,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export const apiClient = {
  get:    <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { method: 'GET', ...options }),

  post:   <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { method: 'POST', body, ...options }),

  put:    <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { method: 'PUT', body, ...options }),

  patch:  <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { method: 'PATCH', body, ...options }),

  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { method: 'DELETE', ...options }),
};
