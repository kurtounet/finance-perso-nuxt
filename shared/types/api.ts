// types/api.ts
export interface Pagination {
  page: number
  pageSize: number
  total: number
  pageCount: number
}

export type ValidationErrors = Record<string, string[]> // { field: ["msg1", "msg2"] }

export interface ApiSuccess<T> {
  success: true
  data: T
  message?: string
  meta?: Partial<Pagination> & Record<string, unknown>
}

export interface ApiErrorPayload {
  code?: string | number
  message: string
  details?: unknown
  validation?: ValidationErrors
}

export interface ApiFailure {
  success: false
  error: ApiErrorPayload
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure

export const isOk = <T>(r: ApiResponse<T>): r is ApiSuccess<T> => r.success === true
