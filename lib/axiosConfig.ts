

import { ApiError } from '@/types';
import axios, { AxiosError } from 'axios';

// Validate that the API URL is set
if (!process.env.NEXT_PUBLIC_API_URL) {
  console.error('NEXT_PUBLIC_API_URL is not defined in environment variables');
}

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // e.g., https://api.example.com
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable sending cookies with requests for Better Auth
});

// Request interceptor - Better Auth uses cookies, so no need to manually add tokens
axiosInstance.interceptors.request.use(
  (config) => {
    // Better Auth automatically sends session cookies with credentials enabled
    // No need to manually add Authorization header
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; errors?: any }>) => {
    const apiError: ApiError = {
      message: error.response?.data?.message || error.message || 'An error occurred',
      statusCode: error.response?.status,
      errors: error.response?.data?.errors,
    };
    return Promise.reject(apiError);
  }
);

export default axiosInstance;