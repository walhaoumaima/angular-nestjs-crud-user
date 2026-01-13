export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
export interface User {
  id: number;
  name: string;
  email: string;
}
