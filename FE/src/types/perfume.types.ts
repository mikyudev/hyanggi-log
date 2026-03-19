// ── 공통 응답 래퍼 ────────────────────────────────────────
export interface BaseResponse {
  status: number;
  message: string;
}

export interface DataResponse<T> extends BaseResponse {
  data: T;
}

export interface PageInfo {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

// ── Request 타입 ──────────────────────────────────────────
export interface LikeRequest {
  perfume_id: number;
}

export interface CollectRequest {
  perfume_id: number;
}

export interface ReviewRequest {
  perfumeId: number;
  rating: number;
  content: string;
}

// ── 도메인 타입 ───────────────────────────────────────────
export interface PerfumeNotes {
  top: string[];
  middle: string[];
  base: string[];
  single: string[];
}

export interface PerfumeReview {
  nickname: string;
  content: string;
  rating: number;
  createdAt: string;
}

/** 향수 검색 목록 아이템 */
export interface PerfumeListItem {
  perfumeId: number;
  image: string;
  brand: string;
  name: string;
  price: number;
  accords: string[];
}

export interface PerfumeListData extends PageInfo {
  perfumes: PerfumeListItem[];
}

/** 향수 상세 */
export interface PerfumeDetail {
  image: string;
  brand: string;
  name: string;
  price: number;
  accords: string[];
  notes: PerfumeNotes;
  reviews: PerfumeReview[];
}

// ── 응답 타입 ─────────────────────────────────────────────
export type GetPerfumeListResponse = DataResponse<PerfumeListData>;
export type GetPerfumeDetailResponse = DataResponse<PerfumeDetail>;
export type CollectPerfumeResponse = BaseResponse;
export type PostPerfumeReviewResponse = BaseResponse;
