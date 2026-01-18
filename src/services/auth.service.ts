import api from './api';
import { AuthResponse, LoginCredentials, RegisterData, Vet } from '@/types';

export const authService = {
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post('/vet/register', data);
    return response.data;
  },

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post('/vet/login', credentials);
    return response.data;
  },

  async logout(refreshToken: string): Promise<void> {
    await api.post('/vet/logout', { refreshToken });
  },

  async refreshToken(refreshToken: string): Promise<{ accessToken: string }> {
    const response = await api.post('/vet/refresh', { refreshToken });
    return response.data;
  },

  async getProfile(): Promise<Vet> {
    const response = await api.get('/vet/profile');
    return response.data;
  },
};
