import { create } from 'zustand';
import { NamesData, Dataset } from '../data/nameModel';
import { loadNamesData } from '../data/loadCsv';

interface NamesStore {
  data: NamesData | null;
  isLoading: boolean;
  error: string | null;
  currentGender: Dataset;
  loadData: () => Promise<void>;
  setGender: (gender: Dataset) => void;
}

export const useNamesStore = create<NamesStore>((set) => ({
  data: null,
  isLoading: false,
  error: null,
  currentGender: 'boy',

  loadData: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await loadNamesData();
      set({ data, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load data',
        isLoading: false,
      });
    }
  },

  setGender: (gender: Dataset) => {
    set({ currentGender: gender });
  },
}));

