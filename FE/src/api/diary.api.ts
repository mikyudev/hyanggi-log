/**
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
};
