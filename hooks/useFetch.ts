import axiosInstance from '@/lib/axiosConfig';
import { ApiError, FetchOptions } from '@/types';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { AxiosRequestConfig } from 'axios';

interface UseFetchParams {
  endpoint: string; // Just pass the endpoint like '/users' or '/api/messages'
  queryKey: (string | number | boolean | null | undefined)[];
  options?: FetchOptions;
  config?: AxiosRequestConfig;
}

// Helper function to ensure endpoint starts with /
const normalizeEndpoint = (endpoint: string): string => {
  return endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
};

export const useFetch = <TData = unknown>({
  endpoint,
  queryKey,
  options = {},
  config = {},
}: UseFetchParams): UseQueryResult<TData, ApiError> => {
  const {
    enabled = true,
    staleTime = 5 * 60 * 1000, // 5 minutes
    cacheTime = 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus = false,
  } = options;

  // Normalize the endpoint to ensure it starts with /
  const normalizedEndpoint = normalizeEndpoint(endpoint);

  return useQuery<TData, ApiError>({
    queryKey,
    queryFn: async () => {
      // The base URL (NEXT_PUBLIC_API_URL) is automatically prepended by axiosInstance
      const { data } = await axiosInstance.get<TData>(normalizedEndpoint, config);
      return data;
    },
    enabled,
    staleTime,
    gcTime: cacheTime,
    refetchOnWindowFocus,
    retry: (failureCount, error) => {
      // Don't retry on 4xx errors
      if (error.statusCode && error.statusCode >= 400 && error.statusCode < 500) {
        return false;
      }
      return failureCount < 2;
    },
  });
};

/**
 * Custom hook for GET requests using React Query
 * 
 * @example
 * // Simple usage - just pass the endpoint
 * const { data, isLoading, error } = useFetch<User>({
 *   endpoint: '/users/123', // or 'users/123' - both work
 *   queryKey: ['user', 123],
 * });
 * 
 * @example
 * // With options
 * const { data, isLoading, error } = useFetch<User[]>({
 *   endpoint: '/users',
 *   queryKey: ['users'],
 *   options: { 
 *     enabled: !!userId,
 *     staleTime: 60000 
 *   }
 * });
 * 
 * @example
 * // With query parameters
 * const { data } = useFetch<Message[]>({
 *   endpoint: '/messages',
 *   queryKey: ['messages', chatId],
 *   config: {
 *     params: { chatId, limit: 50 }
 *   }
 * });
 * 
 * Note: The base URL (NEXT_PUBLIC_API_URL) is automatically prepended.
 * Make sure it's defined in your .env file:
 * NEXT_PUBLIC_API_URL=https://api.example.com
 */