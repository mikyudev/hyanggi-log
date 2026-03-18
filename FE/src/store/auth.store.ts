import type { StateCreator } from 'zustand';
import { authApi } from '../api';
import { setApiAccessToken } from '../api/client';
import type { LoginRequest, SignupDraft } from '../types/auth.types';

const AUTH_STORAGE_KEY = 'scentlog.auth';

type PersistedAuthState = {
  accessToken: string | null;
  hasOnboarded: boolean;
};

function readPersistedAuthState(): PersistedAuthState {
  if (typeof window === 'undefined') {
    return {
      accessToken: null,
      hasOnboarded: false,
    };
  }

  try {
    const stored = window.localStorage.getItem(AUTH_STORAGE_KEY);

    if (!stored) {
      return {
        accessToken: null,
        hasOnboarded: false,
      };
    }

    const parsed = JSON.parse(stored) as Partial<PersistedAuthState>;

    return {
      accessToken: typeof parsed.accessToken === 'string' ? parsed.accessToken : null,
      hasOnboarded: parsed.hasOnboarded === true,
    };
  } catch {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    return {
      accessToken: null,
      hasOnboarded: false,
    };
  }
}

function persistAuthState(state: PersistedAuthState) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
}

const initialPersistedAuthState = readPersistedAuthState();

// Keep the API client aligned with persisted auth before any bootstrap requests run.
setApiAccessToken(initialPersistedAuthState.accessToken);

export interface AuthState {
  hasOnboarded: boolean;
  isAuthenticated: boolean;
  accessToken: string | null;
  signupDraft: SignupDraft | null;
  isAuthReady: boolean;
  isBootstrappingAuth: boolean;

  setHasOnboarded: (value: boolean) => void;
  setAuthenticated: (token: string) => void;
  clearAuthState: () => void;
  setSignupDraft: (draft: SignupDraft) => void;
  clearSignupDraft: () => void;
  bootstrapAuth: () => Promise<void>;
  login: (body: LoginRequest) => Promise<void>;
  signup: (payload: { age: string; gender: string }) => Promise<void>;
  logout: () => Promise<void>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createAuthSlice: StateCreator<any, [], [], AuthState> = (set, get) => ({
  hasOnboarded: initialPersistedAuthState.hasOnboarded,
  isAuthenticated: false,
  accessToken: initialPersistedAuthState.accessToken,
  signupDraft: null,
  isAuthReady: initialPersistedAuthState.accessToken === null,
  isBootstrappingAuth: false,

  setHasOnboarded: (value: boolean) => {
    set({ hasOnboarded: value });
    persistAuthState({
      accessToken: get().accessToken,
      hasOnboarded: value,
    });
  },

  setAuthenticated: (token: string) => {
    setApiAccessToken(token);
    set({
      accessToken: token,
      isAuthenticated: true,
      isAuthReady: true,
      isBootstrappingAuth: false,
    });
    persistAuthState({
      accessToken: token,
      hasOnboarded: get().hasOnboarded,
    });
  },

  clearAuthState: () => {
    const { hasOnboarded } = get();

    setApiAccessToken(null);
    set({
      accessToken: null,
      isAuthenticated: false,
      signupDraft: null,
      isAuthReady: true,
      isBootstrappingAuth: false,
    });
    persistAuthState({
      accessToken: null,
      hasOnboarded,
    });
    get().resetMyPageState();
  },

  setSignupDraft: (draft: SignupDraft) => set({ signupDraft: draft }),

  clearSignupDraft: () => set({ signupDraft: null }),

  bootstrapAuth: async () => {
    if (get().isBootstrappingAuth) {
      return;
    }

    const token = get().accessToken;

    if (!token) {
      setApiAccessToken(null);
      set({
        isAuthenticated: false,
        isAuthReady: true,
        isBootstrappingAuth: false,
      });
      return;
    }

    setApiAccessToken(token);
    set({
      isAuthReady: false,
      isBootstrappingAuth: true,
    });

    try {
      await get().fetchMe();
      set({
        isAuthenticated: true,
        isAuthReady: true,
        isBootstrappingAuth: false,
      });
      persistAuthState({
        accessToken: token,
        hasOnboarded: get().hasOnboarded,
      });
    } catch {
      get().clearAuthState();
      get().resetProfile();
    }
  },

  login: async (body: LoginRequest) => {
    const response = await authApi.login(body);
    const token = response.data.accessToken;

    get().setAuthenticated(token);
    set({
      hasOnboarded: true,
      signupDraft: null,
      isAuthReady: true,
      isBootstrappingAuth: false,
    });
    persistAuthState({
      accessToken: token,
      hasOnboarded: true,
    });

    try {
      await get().fetchMe();
    } catch (error) {
      get().clearAuthState();
      get().resetProfile();
      throw error;
    }
  },

  signup: async ({ age, gender }: { age: string; gender: string }) => {
    const draft = get().signupDraft as SignupDraft | null;

    if (!draft) {
      throw new Error('회원가입 정보가 없어요. 다시 입력해 주세요.');
    }

    await authApi.signup({
      id: draft.id,
      password: draft.password,
      nickname: draft.nickname,
      age,
      gender,
    });

    set({
      hasOnboarded: true,
      signupDraft: null,
    });
    persistAuthState({
      accessToken: get().accessToken,
      hasOnboarded: true,
    });

    get().updateProfile({
      nickname: draft.nickname,
      age,
      ageRange: age,
      gender,
    });
  },

  logout: async () => {
    let logoutError: unknown;

    try {
      if (get().accessToken) {
        await authApi.logout();
      }
    } catch (error) {
      logoutError = error;
    } finally {
      get().clearAuthState();
      get().resetProfile();
    }

    if (logoutError) {
      throw logoutError;
    }
  },
});
