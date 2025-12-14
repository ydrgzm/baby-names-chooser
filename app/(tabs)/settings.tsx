import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, ThemeMode } from '../../src/theme/ThemeProvider';
import { useSettingsStore } from '../../src/state/settingsStore';
import { useNamesStore } from '../../src/state/namesStore';
import Constants from 'expo-constants';

export default function SettingsScreen() {
  const { theme, themeMode, setThemeMode } = useTheme();
  const { themeMode: storedThemeMode, setThemeMode: setStoredThemeMode, searchMode, setSearchMode } = useSettingsStore();
  const { data } = useNamesStore();

  const themeModes: { value: ThemeMode; label: string }[] = [
    { value: 'system', label: 'System' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
  ];

  const searchModes: { value: 'all' | 'english'; label: string; description: string }[] = [
    { value: 'all', label: 'All Fields', description: 'Search English, Arabic, and meaning' },
    { value: 'english', label: 'English Only', description: 'Search English names only' },
  ];

  const handleThemeChange = (mode: ThemeMode) => {
    setThemeMode(mode);
    setStoredThemeMode(mode);
  };

  const boysCount = data?.boys.length || 0;
  const girlsCount = data?.girls.length || 0;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Theme Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.textTertiary }]}>APPEARANCE</Text>
        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          {themeModes.map((mode, index) => (
            <TouchableOpacity
              key={mode.value}
              style={[
                styles.option,
                index !== themeModes.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border },
              ]}
              onPress={() => handleThemeChange(mode.value)}
            >
              <Text style={[styles.optionLabel, { color: theme.textPrimary }]}>{mode.label}</Text>
              {storedThemeMode === mode.value && (
                <Ionicons name="checkmark" size={24} color={theme.accent} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Search Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.textTertiary }]}>SEARCH</Text>
        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          {searchModes.map((mode, index) => (
            <TouchableOpacity
              key={mode.value}
              style={[
                styles.option,
                styles.optionColumn,
                index !== searchModes.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border },
              ]}
              onPress={() => setSearchMode(mode.value)}
            >
              <View style={styles.optionHeader}>
                <Text style={[styles.optionLabel, { color: theme.textPrimary }]}>{mode.label}</Text>
                {searchMode === mode.value && (
                  <Ionicons name="checkmark" size={24} color={theme.accent} />
                )}
              </View>
              <Text style={[styles.optionDescription, { color: theme.textTertiary }]}>
                {mode.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Data Info Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.textTertiary }]}>DATA</Text>
        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Boy Names</Text>
            <Text style={[styles.infoValue, { color: theme.textPrimary }]}>{boysCount.toLocaleString()}</Text>
          </View>
          <View style={[styles.infoRow, { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Girl Names</Text>
            <Text style={[styles.infoValue, { color: theme.textPrimary }]}>{girlsCount.toLocaleString()}</Text>
          </View>
          <View style={[styles.infoRow, { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Total Names</Text>
            <Text style={[styles.infoValue, { color: theme.textPrimary }]}>
              {(boysCount + girlsCount).toLocaleString()}
            </Text>
          </View>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.textTertiary }]}>ABOUT</Text>
        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>App Version</Text>
            <Text style={[styles.infoValue, { color: theme.textPrimary }]}>
              {Constants.expoConfig?.version || '1.0.0'}
            </Text>
          </View>
          <View style={[styles.infoRow, { borderTopWidth: 1, borderTopColor: theme.border }]}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Built By</Text>
            <Text style={[styles.infoValue, { color: theme.textPrimary }]}>
              Muhammad Zeshan Ayub
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Ionicons name="code-slash" size={20} color={theme.textTertiary} />
        <Text style={[styles.footerText, { color: theme.textTertiary, marginTop: 8 }]}>
          Baby Names Chooser
        </Text>
        <Text style={[styles.footerSubtext, { color: theme.textTertiary }]}>
          Developed with ❤️ by Muhammad Zeshan Ayub
        </Text>
        <Text style={[styles.footerSubtext, { color: theme.textTertiary, marginTop: 4 }]}>
          Offline baby name browser
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  card: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  optionColumn: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  optionDescription: {
    fontSize: 14,
    lineHeight: 18,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  infoLabel: {
    fontSize: 16,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    gap: 2,
  },
  footerText: {
    fontSize: 16,
    fontWeight: '600',
  },
  footerSubtext: {
    fontSize: 13,
  },
});

