import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeProvider';
import { NameRow } from '../data/nameModel';

interface NameRowCardProps {
  name: NameRow;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
}

export function NameRowCard({ name, isFavorite, onPress, onToggleFavorite }: NameRowCardProps) {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityLabel={`${name.english}, ${name.arabic}`}
      accessibilityHint="Tap to view details"
      accessibilityRole="button"
    >
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={[styles.english, { color: theme.textPrimary }]} numberOfLines={1}>
            {name.english}
          </Text>
          <View style={styles.scriptNames}>
            <Text style={[styles.arabic, { color: theme.textSecondary }]} numberOfLines={1}>
              {name.arabic}
            </Text>
            {name.urdu && (
              <Text style={[styles.separator, { color: theme.textTertiary }]}>•</Text>
            )}
            {name.urdu && (
              <Text style={[styles.urdu, { color: theme.textSecondary }]} numberOfLines={1}>
                {name.urdu}
              </Text>
            )}
          </View>
          <Text style={[styles.meaning, { color: theme.textTertiary }]} numberOfLines={2}>
            {name.meaning}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          accessibilityRole="button"
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorite ? theme.accent : theme.textTertiary}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
  },
  content: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 14,
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  english: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  scriptNames: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  arabic: {
    fontSize: 15,
    textAlign: 'left',
    writingDirection: 'rtl',
    lineHeight: 20,
  },
  separator: {
    fontSize: 15,
    marginHorizontal: 6,
  },
  urdu: {
    fontSize: 15,
    textAlign: 'left',
    writingDirection: 'rtl',
    lineHeight: 20,
  },
  meaning: {
    fontSize: 13,
    lineHeight: 18,
  },
  favoriteButton: {
    padding: 6,
  },
});

