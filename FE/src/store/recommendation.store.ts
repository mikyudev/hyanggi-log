import type { StateCreator } from 'zustand';

export interface RecommendationState {
  selectedHistoryId: string | null;
  isGiftMode: boolean;

  setSelectedHistoryId: (id: string | null) => void;
  setIsGiftMode: (v: boolean) => void;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createRecommendationSlice: StateCreator<any, [], [], RecommendationState> = (set) => ({
  selectedHistoryId: null,
  isGiftMode: false,

  setSelectedHistoryId: (id: string | null) => set({ selectedHistoryId: id }),
  setIsGiftMode: (v: boolean) => set({ isGiftMode: v }),
});
