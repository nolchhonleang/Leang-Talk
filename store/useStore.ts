import { create } from 'zustand';
import { UserSettings, AvatarConfig } from '../types';

interface AppState {
  user: UserSettings | null;
  roomId: string | null;
  setUser: (user: UserSettings) => void;
  updateAvatarConfig: (config: Partial<AvatarConfig>) => void;
  setRoomId: (id: string | null) => void;
  setTheme: (theme: 'light' | 'dark' | 'auto') => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  roomId: null,

  setUser: (user) => {
    localStorage.setItem('leang-talk-user', JSON.stringify(user));
    set({ user });
  },

  updateAvatarConfig: (config) =>
    set((state) => {
      if (!state.user) return {};
      const nextUser = {
        ...state.user,
        avatarConfig: { ...state.user.avatarConfig, ...config },
      };
      localStorage.setItem('leang-talk-user', JSON.stringify(nextUser));
      return { user: nextUser };
    }),

  setRoomId: (roomId) => set({ roomId }),

  setTheme: (theme) => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (theme === 'dark' || (theme === 'auto' && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    set((state) => (state.user ? { user: { ...state.user, theme } } : {}));
  },
}));

const stored = localStorage.getItem('leang-talk-user');
if (stored) {
  try {
    useStore.getState().setUser(JSON.parse(stored));
  } catch {
    localStorage.removeItem('leang-talk-user');
  }
}
