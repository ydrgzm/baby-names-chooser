import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SearchMode } from '../data/search';

const THEME_KEY = '@baby_names_theme';
const SEARCH_MODE_KEY = '@baby_names_search_mode';

type ThemeMode = 'light' | 'dark' | 'system';

interface SettingsStore {
  themeMode: ThemeMode;
  searchMode: SearchMode;
  isLoaded: boolean;
  loadSettings: () => Promise<void>;
  setThemeMode: (mode: ThemeMode) => Promise<void>;
  setSearchMode: (mode: SearchMode) => Promise<void>;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  themeMode: 'system',
  searchMode: 'all',
  isLoaded: false,

  loadSettings: async () => {
    try {
      const [theme, searchMode] = await Promise.all([
        AsyncStorage.getItem(THEME_KEY),
        AsyncStorage.getItem(SEARCH_MODE_KEY),
      ]);

      set({
        themeMode: (theme as ThemeMode) || 'system',
        searchMode: (searchMode as SearchMode) || 'all',
        isLoaded: true,
      });
    } catch (error) {
      console.error('Error loading settings:', error);
      set({ isLoaded: true });
    }
  },

  setThemeMode: async (mode: ThemeMode) => {
    set({ themeMode: mode });
    try {
      await AsyncStorage.setItem(THEME_KEY, mode);
    } catch (error) {
      console.error('Error saving theme mode:', error);
    }
  },

  setSearchMode: async (mode: SearchMode) => {
    set({ searchMode: mode });
    try {
      await AsyncStorage.setItem(SEARCH_MODE_KEY, mode);
    } catch (error) {
      console.error('Error saving search mode:', error);
    }
  },
}));

