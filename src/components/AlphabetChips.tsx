import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

interface AlphabetChipsProps {
  selected: string | null; // null = 'All'
  onSelect: (letter: string | null) => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function AlphabetChips({ selected, onSelect }: AlphabetChipsProps) {
  const { theme } = useTheme();
  const scrollViewRef = useRef<ScrollView>(null);

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TouchableOpacity
          style={[
            styles.chip,
            { borderColor: theme.border },
            selected === null && { backgroundColor: theme.accentSubtle, borderColor: theme.accent },
          ]}
          onPress={() => onSelect(null)}
        >
          <Text
            style={[
              styles.chipText,
              { color: selected === null ? theme.accent : theme.textSecondary },
            ]}
          >
            All
          </Text>
        </TouchableOpacity>
        {ALPHABET.map((letter) => (
          <TouchableOpacity
            key={letter}
            style={[
              styles.chip,
              { borderColor: theme.border },
              selected === letter && { backgroundColor: theme.accentSubtle, borderColor: theme.accent },
            ]}
            onPress={() => onSelect(letter)}
          >
            <Text
              style={[
                styles.chipText,
                { color: selected === letter ? theme.accent : theme.textSecondary },
              ]}
            >
              {letter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1.5,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});

