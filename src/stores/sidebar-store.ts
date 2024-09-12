import { createJSONStorage, persist } from 'zustand/middleware';
import { createStore } from 'zustand/vanilla';

export type SidebarState = {
  collapsed: boolean;
};

export type SidebarActions = {
  toggleCollapse: () => void;
  openSidebar: () => void;
  collapseSidebar: () => void;
};

export type SidebarStore = SidebarState & SidebarActions;

export const defaultInitState: SidebarState = {
  collapsed: false,
};

export const createSidebarStore = (
  initState: SidebarState = defaultInitState,
) => {
  return createStore<SidebarStore>()(
    persist(
      (set) => ({
        ...initState,
        toggleCollapse: () =>
          set(({ collapsed }) => ({ collapsed: !collapsed })),
        openSidebar: () => set({ collapsed: false }),
        collapseSidebar: () => set({ collapsed: true }),
      }),
      {
        name: 'sidebar-configuration',
        storage: createJSONStorage(() => localStorage),
      },
    ),
  );
};
