import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@baby_names_favorites';

interface FavoritesStore {
  favorites: Set<string>;
  isLoaded: boolean;
  loadFavorites: () => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  isFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesStore>((set, get) => ({
  favorites: new Set(),
  isLoaded: false,

  loadFavorites: async () => {
    try {
      const stored = await AsyncStorage.getItem(FAVORITES_KEY);
      if (stored) {
        const ids = JSON.parse(stored) as string[];
        set({ favorites: new Set(ids), isLoaded: true });
      } else {
        set({ isLoaded: true });
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
      set({ isLoaded: true });
    }
  },

  toggleFavorite: async (id: string) => {
    const { favorites } = get();
    const newFavorites = new Set(favorites);

    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }

    set({ favorites: newFavorites });

    try {
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(newFavorites)));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  },

  isFavorite: (id: string) => {
    return get().favorites.has(id);
  },
}));

