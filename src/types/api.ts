// Auth types
export interface LoginData {
  username: string;
  password: string;
}

export interface LoginResponse {
  token?: string;
  message?: string;
}

export interface AuthUser {
  name: string;
  email: string;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

// City types
export interface City {
  _id: string;
  name: string;
  code: string;
}

export interface CreateCityPayload {
  name: string;
  code: string;
}

export interface EditCityPayload {
  cityId: string;
  name?: string;
  code?: string;
}