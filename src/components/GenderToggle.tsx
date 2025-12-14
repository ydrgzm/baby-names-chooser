import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Dataset } from '../data/nameModel';

interface GenderToggleProps {
  value: Dataset;
  onChange: (gender: Dataset) => void;
}

export function GenderToggle({ value, onChange }: GenderToggleProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          styles.leftButton,
          { borderColor: theme.border },
          value === 'boy' && { backgroundColor: theme.accent },
        ]}
        onPress={() => onChange('boy')}
        accessibilityLabel="Boy names"
        accessibilityRole="button"
        accessibilityState={{ selected: value === 'boy' }}
      >
        <Text
          style={[
            styles.text,
            { color: value === 'boy' ? '#FFFFFF' : theme.textSecondary },
          ]}
        >
          Boy
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.button,
          styles.rightButton,
          { borderColor: theme.border },
          value === 'girl' && { backgroundColor: theme.accent },
        ]}
        onPress={() => onChange('girl')}
        accessibilityLabel="Girl names"
        accessibilityRole="button"
        accessibilityState={{ selected: value === 'girl' }}
      >
        <Text
          style={[
            styles.text,
            { color: value === 'girl' ? '#FFFFFF' : theme.textSecondary },
          ]}
        >
          Girl
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  leftButton: {
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    borderRightWidth: 0.75,
  },
  rightButton: {
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    borderLeftWidth: 0.75,
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});

