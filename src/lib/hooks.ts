import { useQuery } from '@tanstack/react-query'
import { makeApi } from './api'
import type { Post, User } from './types'

export const usePosts = (baseUrl?: string) => {
  const api = makeApi({ baseUrl })
  return useQuery<Post[]>({
    queryKey: ['posts', baseUrl],
    queryFn: api.fetchPosts,
  })
}

export const useUser = (userId?: number, baseUrl?: string) => {
  const api = makeApi({ baseUrl })
  return useQuery<User>({
    queryKey: ['user', userId, baseUrl],
    queryFn: () => api.fetchUser(userId!),
    enabled: !!userId,
  })
}
