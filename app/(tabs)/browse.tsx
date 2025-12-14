import React, { useState, useMemo, useRef } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, Animated } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import BottomSheet from '@gorhom/bottom-sheet';
import { Ionicons } from '@expo/vector-icons';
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

export default function BrowseScreen() {
  const { theme } = useTheme();
  const { data, isLoading, loadData, currentGender, setGender } = useNamesStore();
  const { loadFavorites, toggleFavorite, isFavorite } = useFavoritesStore();
  const { searchMode, loadSettings } = useSettingsStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedName, setSelectedName] = useState<NameRow | null>(null);

  const bottomSheetRef = useRef<BottomSheet>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Fade in animation on mount
  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  // Data is already loaded by AppInitializer

  // Filter and search names
  const filteredNames = useMemo(() => {
    if (!data) return [];

    const names = currentGender === 'boy' ? data.boys : data.girls;
    const byLetter = currentGender === 'boy' ? data.boysByLetter : data.girlsByLetter;

    // Apply letter filter
    let filtered = selectedLetter ? byLetter.get(selectedLetter) || [] : names;

    // Apply search
    if (searchQuery.trim()) {
      filtered = searchNames({
        query: searchQuery,
        names: filtered,
        mode: searchMode,
      });
    }

    return filtered;
  }, [data, currentGender, selectedLetter, searchQuery, searchMode]);

  const totalCount = useMemo(() => {
    if (!data) return 0;
    return currentGender === 'boy' ? data.boys.length : data.girls.length;
  }, [data, currentGender]);

  if (isLoading || !data) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.accent} />
      </View>
    );
  }

  const hasActiveFilters = searchQuery.trim() !== '' || selectedLetter !== null;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Improved Header */}
      <Animated.View 
        style={[
          styles.headerContainer, 
          { backgroundColor: theme.surface, opacity: fadeAnim }
        ]}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <View style={[styles.iconContainer, { backgroundColor: theme.accentSubtle }]}>
              <Ionicons name="search" size={20} color={theme.accent} />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
                Browse Names
              </Text>
              <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>
                {currentGender === 'boy' ? '7,636 boy names' : '6,936 girl names'}
              </Text>
            </View>
          </View>
          {hasActiveFilters && (
            <View style={[styles.countBadge, { backgroundColor: theme.accentSubtle }]}>
              <Text style={[styles.countBadgeText, { color: theme.accent }]}>
                {filteredNames.length}
              </Text>
            </View>
          )}
        </View>
      </Animated.View>

      {/* Filters Section */}
      <View style={styles.filtersSection}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        <GenderToggle value={currentGender} onChange={setGender} />
        <AlphabetChips selected={selectedLetter} onSelect={setSelectedLetter} />
      </View>

      {filteredNames.length === 0 ? (
        <EmptyState
          icon="search-outline"
          title="No names found"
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 13,
    fontWeight: '500',
  },
  countBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    minWidth: 44,
    alignItems: 'center',
  },
  countBadgeText: {
    fontSize: 15,
    fontWeight: '800',
  },
  filtersSection: {
    paddingBottom: 8,
  },
});

