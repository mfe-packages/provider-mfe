import type { Post, User } from './types'

export type ApiConfig = {
  baseUrl?: string
}

const DEFAULT_BASE_URL = 'https://jsonplaceholder.typicode.com'

export const makeApi = (config?: ApiConfig) => {
  const baseUrl = config?.baseUrl ?? DEFAULT_BASE_URL
  return {
    fetchPosts: async (): Promise<Post[]> => {
      const res = await fetch(`${baseUrl}/posts`)
      if (!res.ok) throw new Error('Falha ao buscar posts')
      return res.json()
    },
    fetchUser: async (userId: number): Promise<User> => {
      const res = await fetch(`${baseUrl}/users/${userId}`)
      if (!res.ok) throw new Error('Falha ao buscar usuário')
      return res.json()
    },
  }
}
