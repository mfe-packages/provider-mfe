import { create } from 'zustand'

type State = {
  selectedUserId?: number
}

type Actions = {
  setSelectedUserId: (id?: number) => void
}

export const usePostsStore = create<State & Actions>((set) => ({
  selectedUserId: undefined,
  setSelectedUserId: (id) => set({ selectedUserId: id }),
}))
