import type { BaseResponse, DataResponse } from '../types/api.types';
import type { LoginData, LoginRequest, SignupRequest } from '../types/auth.types';
import { apiClient } from './client';

export type LoginResponse = DataResponse<LoginData>;
export type SignupResponse = BaseResponse;
export type LogoutResponse = BaseResponse;

export const authApi = {
  login: (body: LoginRequest) =>
    apiClient.post<LoginResponse>('/api/v1/auth/login', body, { auth: false }),

  signup: (body: SignupRequest) =>
    apiClient.post<SignupResponse>('/api/v1/auth/signup', body, { auth: false }),

  logout: () =>
    apiClient.post<LogoutResponse>('/api/v1/auth/logout'),
};
