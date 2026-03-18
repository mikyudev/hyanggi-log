import { create } from "zustand";
import {
  createNavigationSlice,
  type NavigationState,
} from "./navigation.store";
import { createAuthSlice, type AuthState } from "./auth.store";
import { createUserSlice, type UserState } from "./user.store";
import { createPerfumeSlice, type PerfumeState } from "./perfume.store";
import {
  createRecommendationSlice,
  type RecommendationState,
} from "./recommendation.store";
import { createDiarySlice, type DiaryState } from "./diary.store";
import { createMyPageSlice, type MyPageState } from "./mypage.store";

export type AppState = NavigationState &
  AuthState &
  UserState &
  PerfumeState &
  RecommendationState &
  DiaryState &
  MyPageState;

export const useAppStore = create<AppState>()((...args) => ({
  ...createNavigationSlice(...args),
  ...createAuthSlice(...args),
  ...createUserSlice(...args),
  ...createPerfumeSlice(...args),
  ...createRecommendationSlice(...args),
  ...createDiarySlice(...args),
  ...createMyPageSlice(...args),
}));

export const useNavigationStore = () =>
  useAppStore((state) => ({
    screen: state.screen,
    prevScreen: state.prevScreen,
    transitionType: state.transitionType,
    setScreen: state.setScreen,
    navigateTo: state.navigateTo,
    pushTo: state.pushTo,
    sheetTo: state.sheetTo,
    goBack: state.goBack,
  }));

export const useAuthStore = () =>
  useAppStore((state) => ({
    hasOnboarded: state.hasOnboarded,
    isAuthenticated: state.isAuthenticated,
    accessToken: state.accessToken,
    signupDraft: state.signupDraft,
    isAuthReady: state.isAuthReady,
    isBootstrappingAuth: state.isBootstrappingAuth,
    setHasOnboarded: state.setHasOnboarded,
    setAuthenticated: state.setAuthenticated,
    clearAuthState: state.clearAuthState,
    setSignupDraft: state.setSignupDraft,
    clearSignupDraft: state.clearSignupDraft,
    bootstrapAuth: state.bootstrapAuth,
    login: state.login,
    signup: state.signup,
    logout: state.logout,
  }));

export const useUserStore = () =>
  useAppStore((state) => ({
    profile: state.profile,
    updateProfile: state.updateProfile,
    fetchMe: state.fetchMe,
    updateMe: state.updateMe,
    deleteMe: state.deleteMe,
    resetProfile: state.resetProfile,
  }));

export const usePerfumeStore = () =>
  useAppStore((state) => ({
    selectedPerfumeId: state.selectedPerfumeId,
    perfumeDetail: state.perfumeDetail,
    searchResults: state.searchResults,
    savedPerfumes: state.savedPerfumes,
    myCollection: state.myCollection,
    isLoading: state.isLoading,
    setSelectedPerfumeId: state.setSelectedPerfumeId,
    searchPerfumes: state.searchPerfumes,
    fetchPerfumeDetail: state.fetchPerfumeDetail,
    likePerfume: state.likePerfume,
    collectPerfume: state.collectPerfume,
    submitReview: state.submitReview,
    toggleSavedPerfume: state.toggleSavedPerfume,
    toggleMyCollection: state.toggleMyCollection,
  }));

export const useRecommendationStore = () =>
  useAppStore((state) => ({
    recommendationHistory: state.recommendationHistory,
    recommendationHistoryPageInfo: state.recommendationHistoryPageInfo,
    selectedHistoryId: state.selectedHistoryId,
    selectedRecommendationDetail: state.selectedRecommendationDetail,
    isGiftMode: state.isGiftMode,
    loading: state.loading,
    error: state.error,
    setSelectedHistoryId: state.setSelectedHistoryId,
    setIsGiftMode: state.setIsGiftMode,
    fetchRecommendationHistory: state.fetchRecommendationHistory,
    fetchRecommendationDetail: state.fetchRecommendationDetail,
    clearSelectedRecommendationDetail: state.clearSelectedRecommendationDetail,
  }));

export const useDiaryStore = () =>
  useAppStore((state) => ({
    diaryEntries: state.diaryEntries,
    tryDiaryEntries: state.tryDiaryEntries,
    diaryDetail: state.diaryDetail,
    tryDiaryDetail: state.tryDiaryDetail,
    tastingLogs: state.tastingLogs,
    selectedDiaryId: state.selectedDiaryId,
    selectedTryDiaryId: state.selectedTryDiaryId,
    isDiaryLoading: state.isDiaryLoading,
    diaryError: state.diaryError,
    fetchDiaries: state.fetchDiaries,
    fetchDiaryDetail: state.fetchDiaryDetail,
    createDiary: state.createDiary,
    fetchTryDiaries: state.fetchTryDiaries,
    fetchTryDiaryDetail: state.fetchTryDiaryDetail,
    createTryDiary: state.createTryDiary,
    setSelectedDiaryId: state.setSelectedDiaryId,
    setSelectedTryDiaryId: state.setSelectedTryDiaryId,
    addDiaryEntry: state.addDiaryEntry,
    updateDiaryEntry: state.updateDiaryEntry,
    addTastingLog: state.addTastingLog,
  }));

export const useMyPageStore = () =>
  useAppStore((state) => ({
    likedPerfumes: state.likedPerfumes,
    likesPageInfo: state.likesPageInfo,
    myPerfumes: state.myPerfumes,
    myPerfumesPageInfo: state.myPerfumesPageInfo,
    myReviews: state.myReviews,
    myReviewsPageInfo: state.myReviewsPageInfo,
    recommendationHistory: state.recommendationHistory,
    recommendationHistoryPageInfo: state.recommendationHistoryPageInfo,
    selectedRecommendationDetail: state.selectedRecommendationDetail,
    loading: state.loading,
    error: state.error,
    fetchLikes: state.fetchLikes,
    removeLike: state.removeLike,
    fetchMyPerfumes: state.fetchMyPerfumes,
    removeMyPerfume: state.removeMyPerfume,
    fetchMyReviews: state.fetchMyReviews,
    fetchRecommendationHistory: state.fetchRecommendationHistory,
    fetchRecommendationDetail: state.fetchRecommendationDetail,
    clearSelectedRecommendationDetail: state.clearSelectedRecommendationDetail,
    resetMyPageState: state.resetMyPageState,
  }));
