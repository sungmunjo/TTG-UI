import { api, setToken } from '@/lib/api';

interface LoginRequest {
  userEmail: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
}

interface RegisterRequest {
  name: string;
  userEmail: string;
  password: string;
}

interface RegisterResponse {
  userInfo: {
    userId: number | string;
    userEmail: string;
    userName: string;
    role: string;
  };
}

export async function register(data: RegisterRequest): Promise<RegisterResponse> {
  return api.post<RegisterResponse>('/auth/register', data);
}

export async function login(data: LoginRequest): Promise<LoginResponse> {
  const res = await api.post<LoginResponse>('/auth/login', data);
  setToken(res.accessToken);
  return res;
}
