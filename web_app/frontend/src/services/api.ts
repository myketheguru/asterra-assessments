import axios from 'axios';
import type { User } from '@/types/User';
import type { Hobby } from '@/types/Hobby';
import type { ApiResponse } from '@/types/ApiResponse';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getUsers = async (): Promise<ApiResponse<User[]>> => {
  const response = await api.get<ApiResponse<User[]>>('/users');
  return response.data;
};

export const addUser = async (userData: Omit<User, 'id'>): Promise<ApiResponse<User>> => {
  const response = await api.post<ApiResponse<User>>('/users', userData);
  return response.data;
};

export const deleteUser = async (id: number): Promise<ApiResponse<void>> => {
  const response = await api.delete<ApiResponse<void>>(`/users/${id}`);
  return response.data;
};

export const addHobby = async (hobbyData: Omit<Hobby, 'id'>): Promise<ApiResponse<Hobby>> => {
  const response = await api.post<ApiResponse<Hobby>>('/hobbies', hobbyData);
  return response.data;
};
