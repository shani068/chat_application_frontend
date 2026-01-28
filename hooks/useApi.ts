import axiosInstance from '@/lib/axiosConfig';
import { ApiError, MutationConfig } from '@/types';
import { useMutation, useQueryClient, UseMutationResult } from '@tanstack/react-query';

type HttpMethod = 'POST' | 'PUT' | 'DELETE';

interface MutationParams<TData, TVariables> {
  endpoint: string;
  method?: HttpMethod;
  invalidateKeys?: (string | number)[][];
  config?: MutationConfig<TData>;
}

interface MutationVariables {
  body?: unknown;
  files?: File | File[];
  params?: Record<string, unknown>;
  fileFieldName?: string; // Custom field name for file uploads
}

export const useApiMutation = <TData = unknown, TVariables extends MutationVariables = MutationVariables>({
  endpoint,
  method = 'POST',
  invalidateKeys = [],
  config = {},
}: MutationParams<TData, TVariables>): UseMutationResult<TData, ApiError, TVariables> => {
  const queryClient = useQueryClient();

  return useMutation<TData, ApiError, TVariables>({
    mutationFn: async (variables) => {
      const { body, files, params, fileFieldName } = variables;

      // Handle file uploads
      if (files) {
        const formData = new FormData();

        // Add files to FormData
        if (Array.isArray(files)) {
          files.forEach((file) => {
            formData.append(fileFieldName || 'files', file);
          });
        } else {
          formData.append(fileFieldName || 'file', files);
        }

        // Add other body data
        if (body && typeof body === 'object') {
          Object.entries(body).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
              formData.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
            }
          });
        }

        const { data } = await axiosInstance.request<TData>({
          url: endpoint,
          method,
          data: formData,
          params,
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        return data;
      }

      // Handle regular requests
      const { data } = await axiosInstance.request<TData>({
        url: endpoint,
        method,
        data: body,
        params,
      });

      return data;
    },
    onSuccess: (data) => {
      // Invalidate specified query keys
      invalidateKeys.forEach((key) => {
        queryClient.invalidateQueries({ queryKey: key });
      });

      config.onSuccess?.(data);
    },
    onError: config.onError,
    onSettled: config.onSettled,
  });
};

// Example usage:

// 1. POST request with JSON body
// const createUser = useApiMutation<User, { body: CreateUserDto }>({
//   endpoint: '/users',
//   method: 'POST',
//   invalidateKeys: [['users']],
//   config: {
//     onSuccess: (data) => console.log('User created:', data),
//   },
// });
// createUser.mutate({ body: { name: 'John', email: 'john@example.com' } });

// 2. POST request with file upload
// const uploadAvatar = useApiMutation<UploadResponse, { body: { userId: string }, files: File }>({
//   endpoint: '/users/avatar',
//   method: 'POST',
//   invalidateKeys: [['user', userId]],
// });
// uploadAvatar.mutate({ body: { userId: '123' }, files: selectedFile });

// 3. PUT request
// const updateUser = useApiMutation<User, { body: UpdateUserDto }>({
//   endpoint: '/users/123',
//   method: 'PUT',
//   invalidateKeys: [['user', 123], ['users']],
// });
// updateUser.mutate({ body: { name: 'Jane Doe' } });

// 4. DELETE request
// const deleteUser = useApiMutation<void, { params: { id: string } }>({
//   endpoint: '/users',
//   method: 'DELETE',
//   invalidateKeys: [['users']],
// });
// deleteUser.mutate({ params: { id: '123' } });