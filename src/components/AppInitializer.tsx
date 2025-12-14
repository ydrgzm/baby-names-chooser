import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { useNamesStore } from '../state/namesStore';
import { useFavoritesStore } from '../state/favoritesStore';
import { useSettingsStore } from '../state/settingsStore';

interface AppInitializerProps {
  children: React.ReactNode;
}

export function AppInitializer({ children }: AppInitializerProps) {
  const { theme, setThemeMode } = useTheme();
  const { loadData, isLoading: namesLoading } = useNamesStore();
  const { loadFavorites } = useFavoritesStore();
  const { loadSettings, themeMode } = useSettingsStore();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    async function initialize() {
      // Load settings first to get theme preference
      await loadSettings();
      // Load data and favorites in parallel
      await Promise.all([loadData(), loadFavorites()]);
      setIsInitialized(true);
    }

    initialize();
  }, []);

  // Apply theme mode from settings
  useEffect(() => {
    if (themeMode) {
      setThemeMode(themeMode);
    }
  }, [themeMode]);

  if (!isInitialized || namesLoading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.accent} />
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

