import { createStore } from 'zustand/vanilla';
import { persist, createJSONStorage } from 'zustand/middleware';

export type UserState = {
  user: string | null;
};

export type UserActions = {
  saveUser: (data: string) => void;
};

export type UserStore = UserState & UserActions;

export const defaultInitState: UserState = {
  user: null,
};

export const createUserStore = (initState: UserState = defaultInitState) => {
  return createStore<UserStore>()(
    persist(
      (set) => ({
        ...initState,
        saveUser: (user) => set(() => ({ user })),
      }),
      { name: 'user-storage', storage: createJSONStorage(() => localStorage) },
    ),
  );
};
