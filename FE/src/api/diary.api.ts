/**
<<<<<<< HEAD
 * 일기 / 시향 일기 관련 API
 */

import type {
  DiaryCreateBody, TryDiaryCreateBody, PageParams,
  GetDiaryListResponse, GetDiaryDetailResponse, CreateDiaryResponse,
  GetTryDiaryListResponse, GetTryDiaryDetailResponse, CreateTryDiaryResponse,
} from '../types/diary.types';
import { apiClient } from './client';

export const diaryApi = {
  // ── 일기 ────────────────────────────────────────────────

  /** 일기 목록 조회 */
  getEntries: ({ page, size }: PageParams) =>
    apiClient.get<GetDiaryListResponse>(`/api/v1/diaries?page=${page}&size=${size}`),

  /** 일기 상세 조회 */
  getEntry: (diaryId: number) =>
    apiClient.get<GetDiaryDetailResponse>(`/api/v1/diaries/${diaryId}`),

  /** 일기 작성 (multipart/form-data) */
  createEntry: (body: DiaryCreateBody, images?: File[]) => {
    const formData = new FormData();
    formData.append('diary', JSON.stringify(body));
    if (images) {
      images.forEach((file) => formData.append('images', file));
    }
    return apiClient.post<CreateDiaryResponse>('/api/v1/diaries', formData);
  },

  // ── 시향 일기 ────────────────────────────────────────────

  /** 시향 일기 목록 조회 */
  getTryEntries: ({ page, size }: PageParams) =>
    apiClient.get<GetTryDiaryListResponse>(`/api/v1/try-diary?page=${page}&size=${size}`),

  /** 시향 일기 상세 조회 */
  getTryEntry: (tryDiaryId: number) =>
    apiClient.get<GetTryDiaryDetailResponse>(`/api/v1/try-diary/${tryDiaryId}`),

  /** 시향 일기 작성 */
  createTryEntry: (body: TryDiaryCreateBody) =>
    apiClient.post<CreateTryDiaryResponse>('/api/v1/try-diary', body),
=======
 * Diary and tasting log API helpers.
 */

import type { DiaryEntry, TastingLogEntry } from "../types/diary.types";
import { apiClient } from "./client";

export const diaryApi = {
  getEntries: () => apiClient.get<DiaryEntry[]>("/api/v1/diary"),

  createEntry: (body: Omit<DiaryEntry, "id">) =>
    apiClient.post<DiaryEntry>("/api/v1/diary", body),

  updateEntry: (id: string, body: Partial<DiaryEntry>) =>
    apiClient.patch<DiaryEntry>(`/api/v1/diary/${id}`, body),

  deleteEntry: (id: string) => apiClient.delete<void>(`/api/v1/diary/${id}`),

  createTastingLog: (body: Omit<TastingLogEntry, "id">) =>
    apiClient.post<TastingLogEntry>("/api/v1/diary/tasting", body),
>>>>>>> origin/test/user-api-test
};
