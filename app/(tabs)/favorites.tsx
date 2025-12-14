import React, { useEffect, useState, useMemo, useRef } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import BottomSheet from '@gorhom/bottom-sheet';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useNamesStore } from '../../src/state/namesStore';
import { useFavoritesStore } from '../../src/state/favoritesStore';
import { useSettingsStore } from '../../src/state/settingsStore';
import { SearchBar } from '../../src/components/SearchBar';
import { GenderToggle } from '../../src/components/GenderToggle';
import { AlphabetChips } from '../../src/components/AlphabetChips';
import { NameRowCard } from '../../src/components/NameRowCard';
import { EmptyState } from '../../src/components/EmptyState';
import { NameDetailSheet } from '../../src/components/NameDetailSheet';
import { searchNames } from '../../src/data/search';
import { NameRow } from '../../src/data/nameModel';

export default function FavoritesScreen() {
  const { theme } = useTheme();
  const { data, currentGender, setGender } = useNamesStore();
  const { favorites, toggleFavorite, isFavorite } = useFavoritesStore();
  const { searchMode } = useSettingsStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedName, setSelectedName] = useState<NameRow | null>(null);

  const bottomSheetRef = useRef<BottomSheet>(null);

  // Get favorite names for current gender
  const favoriteNames = useMemo(() => {
    if (!data) return [];

    const allNames = currentGender === 'boy' ? data.boys : data.girls;
    return allNames.filter((name) => favorites.has(name.id));
  }, [data, currentGender, favorites]);

  // Filter and search favorite names
  const filteredNames = useMemo(() => {
    let filtered = favoriteNames;

    // Apply letter filter
    if (selectedLetter) {
      filtered = filtered.filter(
        (name) => name.englishLower.charAt(0).toUpperCase() === selectedLetter
      );
    }

    // Apply search
    if (searchQuery.trim()) {
      filtered = searchNames({
        query: searchQuery,
        names: filtered,
        mode: searchMode,
      });
    }

    return filtered;
  }, [favoriteNames, selectedLetter, searchQuery, searchMode]);

  if (!data) return null;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
        <Text style={[styles.count, { color: theme.textTertiary }]}>
          {filteredNames.length} of {favoriteNames.length} favorites
        </Text>
      </View>

      {favoriteNames.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="No favorites yet"
          message="Tap the heart icon on any name to add it to your favorites"
        />
      ) : (
        <>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
          <GenderToggle value={currentGender} onChange={setGender} />
          <AlphabetChips selected={selectedLetter} onSelect={setSelectedLetter} />

          {filteredNames.length === 0 ? (
            <EmptyState
              icon="search-outline"
              title="No favorites found"
              message="Try adjusting your search or filters"
            />
          ) : (
            <FlashList
              data={filteredNames}
              renderItem={({ item }: { item: NameRow }) => (
                <NameRowCard
                  name={item}
                  isFavorite={isFavorite(item.id)}
                  onPress={() => {
                    setSelectedName(item);
                    bottomSheetRef.current?.expand();
                  }}
                  onToggleFavorite={() => toggleFavorite(item.id)}
                />
              )}
              estimatedItemSize={100}
              keyExtractor={(item) => item.id}
            />
          )}

          <NameDetailSheet
            ref={bottomSheetRef}
            name={selectedName}
            isFavorite={selectedName ? isFavorite(selectedName.id) : false}
            onToggleFavorite={() => {
              if (selectedName) {
                toggleFavorite(selectedName.id);
              }
            }}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  count: {
    fontSize: 14,
    fontWeight: '500',
  },
});

