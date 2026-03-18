// ── 공통 응답 래퍼 ────────────────────────────────────────
export interface BaseResponse {
  status: number;
  message: string;
}

export interface DataResponse<T> extends BaseResponse {
  data: T;
}

export interface PageInfo {
  totalElements: number;
  totalPages: number;
  currentPage: number;
}

// ── Request 타입 ──────────────────────────────────────────

/** 일기 작성 Request (multipart - diary 파트에 JSON.stringify해서 전달) */
export interface DiaryCreateBody {
  title: string;
  content: string;
  perfumeId: number;
}

/** 시향 일기 작성 Request */
export interface TryDiaryCreateBody {
  title: string;
  tryItems: TryItemRequest[];
}

export interface TryItemRequest {
  perfumeId: number;
  detail: string;
}

/** 페이지네이션 공통 파라미터 */
export interface PageParams {
  page: number;
  size: number;
}

// ── 일기 응답 타입 ────────────────────────────────────────

export interface DiaryPerfumeSummary {
  perfumeId: number;
  perfumeImageUrl: string;
  perfumeName: string;
  brand: string;
}

export interface DiaryListItem {
  diaryId: number;
  title: string;
  createTime: string;
  detail: string;
  perfume: DiaryPerfumeSummary;
}

export interface DiaryListData {
  content: DiaryListItem[];
  pageInfo: PageInfo;
}

export interface DiaryImage {
  diaryImageUrl: string;
}

export interface DiaryDetailData {
  diaryId: number;
  title: string;
  createTime: string;
  detail: string;
  diaryImage: DiaryImage[];
  perfume: DiaryPerfumeSummary;
}

export interface CreateDiaryData {
  diaryId: number;
}

export type GetDiaryListResponse = DataResponse<DiaryListData>;
export type GetDiaryDetailResponse = DataResponse<DiaryDetailData>;
export type CreateDiaryResponse = DataResponse<CreateDiaryData>;

// ── 시향 일기 응답 타입 ───────────────────────────────────

export interface TryDiaryListItem {
  tryDiaryId: number;
  title: string;
  createTime: string;
  thumbnail: string;
  perfumeName: string;
  brand: string;
}

export interface TryDiaryListData {
  content: TryDiaryListItem[];
  pageInfo: PageInfo;
}

export interface TryItem {
  perfumeId: number;
  perfumeImageUrl: string;
  perfumeName: string;
  brand: string;
  description: string;
}

export interface TryDiaryDetailData {
  tryDiaryId: number;
  title: string;
  createTime: string;
  tryItem: TryItem[];
}

export type GetTryDiaryListResponse = DataResponse<TryDiaryListData>;
export type GetTryDiaryDetailResponse = DataResponse<TryDiaryDetailData>;
export type CreateTryDiaryResponse = BaseResponse;

// ── 캔버스 UI 타입 (DiaryCanvas 전용) ─────────────────────

export interface CanvasElement {
  id: string;
  type: 'photo' | 'perfume' | 'text' | 'sticker' | 'date-label' | 'tag';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
  content: string;
  label?: string;
}
