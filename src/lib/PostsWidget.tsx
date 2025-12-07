import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { usePosts, useUser } from './hooks'
import { usePostsStore } from './store'
import type { Post } from './types'

type Props = {
  baseUrl?: string
  onUserSelected?: (userId: number) => void
}

const client = new QueryClient()

export function PostsWidget(props: Props) {
  return (
    <QueryClientProvider client={client}>
      <PostsList baseUrl={props.baseUrl} onUserSelected={props.onUserSelected} />
    </QueryClientProvider>
  )
}

function PostsList({ baseUrl, onUserSelected }: Props) {
  const { data, isLoading, isError } = usePosts(baseUrl)
  const selectedUserId = usePostsStore((s) => s.selectedUserId)
  const setSelectedUserId = usePostsStore((s) => s.setSelectedUserId)
  const userQuery = useUser(selectedUserId, baseUrl)

  if (isLoading) return <div>Carregando posts...</div>
  if (isError) return <div>Erro ao carregar posts</div>

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {data?.map((p: Post) => (
        <div key={p.id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
          <div style={{ fontWeight: 600 }}>{p.title}</div>
          <div style={{ marginTop: 8, whiteSpace: 'pre-wrap' }}>{p.body}</div>
          <button
            style={{ marginTop: 8 }}
            onClick={() => {
              setSelectedUserId(p.userId)
              onUserSelected?.(p.userId)
            }}
          >
            Ver usuário
          </button>
        </div>
      ))}

      {selectedUserId ? (
        <div style={{ border: '1px solid #bbb', borderRadius: 8, padding: 12 }}>
          {userQuery.isLoading ? (
            <div>Carregando usuário...</div>
          ) : userQuery.isError ? (
            <div>Erro ao carregar usuário</div>
          ) : userQuery.data ? (
            <div>
              <div style={{ fontWeight: 600 }}>
                {userQuery.data.name} ({userQuery.data.username})
              </div>
              <div>{userQuery.data.email}</div>
              <div>{userQuery.data.phone}</div>
              <div>{userQuery.data.website}</div>
              <div style={{ marginTop: 8 }}>{userQuery.data.company.name}</div>
              <button style={{ marginTop: 8 }} onClick={() => setSelectedUserId(undefined)}>
                Fechar
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
