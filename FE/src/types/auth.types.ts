export interface LoginRequest {
  id: string;
  password: string;
}

export interface LoginData {
  accessToken: string;
}

export interface SignupDraft {
  id: string;
  password: string;
  nickname: string;
}

export interface SignupRequest extends SignupDraft {
  age: string;
  gender: string;
}
