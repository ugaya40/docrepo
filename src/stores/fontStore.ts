import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type FontState = {
  fontFamily: string;
};

type FontActions = {
  setFontFamily: (fontFamily: string) => void;
};

export type FontStore = FontState & FontActions;

export const useFontStore = create<FontStore>()(
  persist(
    (set) => ({
      fontFamily: '',

      setFontFamily: (fontFamily) => set({ fontFamily }),
    }),
    {
      name: 'docrepo-font',
      partialize: (state) => ({ fontFamily: state.fontFamily }),
    }
  )
);
