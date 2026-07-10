export interface ApiError {
  error: string;
  statusCode?: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  meta?: any;
}
