import React, { forwardRef, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Share } from 'react-native';
import BottomSheet, { BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '../theme/ThemeProvider';
import { NameRow } from '../data/nameModel';

interface NameDetailSheetProps {
  name: NameRow | null;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const NameDetailSheet = forwardRef<BottomSheet, NameDetailSheetProps>(
  ({ name, isFavorite, onToggleFavorite }, ref) => {
    const { theme } = useTheme();
    const snapPoints = useMemo(() => ['50%', '75%'], []);

    const renderBackdrop = useCallback(
      (props: any) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          opacity={0.5}
        />
      ),
      []
    );

    const copyToClipboard = async (text: string, label: string) => {
      await Clipboard.setStringAsync(text);
      Alert.alert('Copied', `${label} copied to clipboard`);
    };

    const shareNameCard = async () => {
      if (!name) return;

      try {
        // Format the name card nicely
        const arabicLine = `🇸🇦 ${name.arabic}`;
        const urduLine = name.urdu ? `🇵🇰 ${name.urdu}\n` : '';
        
        const message = `📛 ${name.english}\n${arabicLine}\n${urduLine}\n📖 Meaning:\n${name.meaning}\n\n✨ Shared from Baby Names Chooser`;

        const result = await Share.share({
          message: message,
          title: name.english,
        });

        if (result.action === Share.sharedAction) {
          // Successfully shared
          if (result.activityType) {
            // Shared with specific app (iOS)
            console.log('Shared with:', result.activityType);
          }
        } else if (result.action === Share.dismissedAction) {
          // User dismissed the share dialog
          console.log('Share dismissed');
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to share name card');
        console.error('Share error:', error);
      }
    };

    if (!name) return null;

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        backgroundStyle={{ backgroundColor: theme.surfaceElevated }}
        handleIndicatorStyle={{ backgroundColor: theme.textTertiary }}
      >
        <BottomSheetView style={styles.content}>
          <Text style={[styles.english, { color: theme.textPrimary }]}>{name.english}</Text>
          
          <View style={styles.scriptNamesContainer}>
            <View style={styles.scriptRow}>
              <Text style={[styles.scriptLabel, { color: theme.textTertiary }]}>Arabic</Text>
              <Text style={[styles.arabic, { color: theme.textPrimary }]}>{name.arabic}</Text>
            </View>
            {name.urdu && (
              <View style={styles.scriptRow}>
                <Text style={[styles.scriptLabel, { color: theme.textTertiary }]}>Urdu</Text>
                <Text style={[styles.urdu, { color: theme.textPrimary }]}>{name.urdu}</Text>
              </View>
            )}
          </View>

          <View style={[styles.meaningContainer, { backgroundColor: theme.background }]}>
            <Text style={[styles.meaningLabel, { color: theme.textTertiary }]}>Meaning</Text>
            <Text style={[styles.meaning, { color: theme.textPrimary }]}>{name.meaning}</Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.inputBg }]}
              onPress={onToggleFavorite}
            >
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorite ? theme.accent : theme.textSecondary}
              />
              <Text style={[styles.actionText, { color: theme.textPrimary }]}>
                {isFavorite ? 'Unfavorite' : 'Favorite'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.inputBg }]}
              onPress={() => copyToClipboard(name.english, 'English name')}
            >
              <Ionicons name="copy-outline" size={24} color={theme.textSecondary} />
              <Text style={[styles.actionText, { color: theme.textPrimary }]}>Copy English</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.inputBg }]}
              onPress={() => copyToClipboard(name.arabic, 'Arabic name')}
            >
              <Ionicons name="copy-outline" size={24} color={theme.textSecondary} />
              <Text style={[styles.actionText, { color: theme.textPrimary }]}>Copy Arabic</Text>
            </TouchableOpacity>

            {name.urdu && (
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: theme.inputBg }]}
                onPress={() => copyToClipboard(name.urdu, 'Urdu name')}
              >
                <Ionicons name="copy-outline" size={24} color={theme.textSecondary} />
                <Text style={[styles.actionText, { color: theme.textPrimary }]}>Copy Urdu</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.accent }]}
              onPress={shareNameCard}
            >
              <Ionicons name="share-outline" size={24} color="#FFFFFF" />
              <Text style={[styles.actionText, { color: '#FFFFFF' }]}>Share</Text>
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 24,
  },
  english: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
  },
  scriptNamesContainer: {
    marginBottom: 24,
    gap: 12,
  },
  scriptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  scriptLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    width: 50,
  },
  arabic: {
    fontSize: 22,
    textAlign: 'left',
    writingDirection: 'rtl',
    flex: 1,
  },
  urdu: {
    fontSize: 22,
    textAlign: 'left',
    writingDirection: 'rtl',
    flex: 1,
  },
  meaningContainer: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  meaningLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  meaning: {
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

