import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useNamesStore } from '../../src/state/namesStore';
import { useFavoritesStore } from '../../src/state/favoritesStore';
import { GenderToggle } from '../../src/components/GenderToggle';
import { NameRow, Dataset } from '../../src/data/nameModel';

const { width } = Dimensions.get('window');

export default function ChooserScreen() {
  const { theme } = useTheme();
  const { data } = useNamesStore();
  const { toggleFavorite, isFavorite } = useFavoritesStore();

  const [selectedGender, setSelectedGender] = useState<Dataset>('boy');
  const [chosenName, setChosenName] = useState<NameRow | null>(null);
  const [isChoosing, setIsChoosing] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const headerHeight = useRef(new Animated.Value(1)).current;
  const headerOpacity = useRef(new Animated.Value(1)).current;

  const collapseHeader = () => {
    Animated.parallel([
      Animated.timing(headerHeight, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false, // Layout animations need false
      }),
      Animated.timing(headerOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false, // Keep both on same driver
      }),
    ]).start();
  };

  const expandHeader = () => {
    Animated.parallel([
      Animated.timing(headerHeight, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false, // Layout animations need false
      }),
      Animated.timing(headerOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false, // Keep both on same driver
      }),
    ]).start();
  };

  const chooseName = () => {
    if (!data || isChoosing) return;

    const names = selectedGender === 'boy' ? data.boys : data.girls;
    
    if (names.length === 0) return;

    setIsChoosing(true);

    // Collapse header if this is the first choice
    if (!chosenName) {
      collapseHeader();
    }

    // Animate out with fade and scale
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 0.85,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Pick random name
      const randomIndex = Math.floor(Math.random() * names.length);
      const randomName = names[randomIndex];
      setChosenName(randomName);

      // Animate in with fade and scale
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 7,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIsChoosing(false);
      });
    });
  };

  const animateButton = () => {
    Animated.sequence([
      Animated.spring(buttonScale, {
        toValue: 0.95,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.spring(buttonScale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
  };

  if (!data) return null;

  const headerMaxHeight = headerHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 160], // Approximate height of the header
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        {/* Collapsible Header */}
        <Animated.View
          style={[
            styles.headerContainer,
            {
              maxHeight: headerMaxHeight,
              opacity: headerOpacity,
            },
          ]}
        >
          <View style={styles.header}>
            <View style={[styles.iconContainer, { backgroundColor: theme.accentSubtle }]}>
              <Ionicons name="sparkles" size={28} color={theme.accent} />
            </View>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              Name Chooser
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              Let fate decide the perfect name for your baby
            </Text>
          </View>
        </Animated.View>

        {/* Gender Toggle */}
        <GenderToggle 
          value={selectedGender} 
          onChange={(gender) => {
            setSelectedGender(gender);
            // Expand header when changing gender to show context
            if (chosenName) {
              expandHeader();
              setChosenName(null);
            }
          }} 
        />

        {/* Name Card or Empty State */}
        {chosenName ? (
          <Animated.View
            style={[
              styles.nameCard,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <View
              style={[
                styles.nameCardInner,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  shadowColor: theme.isDark ? '#000' : theme.textPrimary,
                },
              ]}
            >
              {/* Decorative gradient top */}
              <View style={styles.cardGradientTop}>
                <LinearGradient
                  colors={[theme.accentSubtle, 'transparent']}
                  style={styles.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                />
              </View>

              <View style={styles.nameContent}>
                {/* Name Header with Favorite */}
                <View style={styles.nameHeader}>
                  <View style={styles.nameTextContainer}>
                    <Text 
                      style={[styles.englishName, { color: theme.textPrimary }]}
                      adjustsFontSizeToFit
                      numberOfLines={2}
                      minimumFontScale={0.65}
                    >
                      {chosenName.english}
                    </Text>
                    <View style={[styles.badge, { backgroundColor: theme.accentSubtle }]}>
                      <Ionicons name="sparkles" size={12} color={theme.accent} />
                      <Text style={[styles.badgeText, { color: theme.accent }]}>
                        {selectedGender === 'boy' ? 'Boy' : 'Girl'}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={[
                      styles.favoriteButton,
                      { backgroundColor: theme.inputBg },
                    ]}
                    onPress={() => toggleFavorite(chosenName.id)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    accessibilityLabel={
                      isFavorite(chosenName.id) ? 'Remove from favorites' : 'Add to favorites'
                    }
                    accessibilityRole="button"
                  >
                    <Ionicons
                      name={isFavorite(chosenName.id) ? 'heart' : 'heart-outline'}
                      size={24}
                      color={isFavorite(chosenName.id) ? theme.accent : theme.textSecondary}
                    />
                  </TouchableOpacity>
                </View>

                {/* Arabic & Urdu Names */}
                <View style={styles.scriptNamesContainer}>
                  <View style={styles.scriptRow}>
                    <Text style={[styles.scriptLabel, { color: theme.textTertiary }]}>Arabic</Text>
                    <Text 
                      style={[styles.scriptName, { color: theme.textSecondary }]}
                      adjustsFontSizeToFit
                      numberOfLines={1}
                      minimumFontScale={0.7}
                    >
                      {chosenName.arabic}
                    </Text>
                  </View>
                  {chosenName.urdu && (
                    <View style={styles.scriptRow}>
                      <Text style={[styles.scriptLabel, { color: theme.textTertiary }]}>Urdu</Text>
                      <Text 
                        style={[styles.scriptName, { color: theme.textSecondary }]}
                        adjustsFontSizeToFit
                        numberOfLines={1}
                        minimumFontScale={0.7}
                      >
                        {chosenName.urdu}
                      </Text>
                    </View>
                  )}
                </View>

                {/* Meaning */}
                <View style={[styles.meaningContainer, { backgroundColor: theme.inputBg }]}>
                  <View style={styles.meaningHeader}>
                    <Ionicons name="information-circle" size={16} color={theme.accent} />
                    <Text style={[styles.meaningLabel, { color: theme.accent }]}>
                      MEANING
                    </Text>
                  </View>
                  <Text 
                    style={[styles.meaning, { color: theme.textPrimary }]}
                    numberOfLines={6}
                  >
                    {chosenName.meaning}
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>
        ) : (
          <View style={[styles.emptyCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <View style={[styles.emptyIconContainer, { backgroundColor: theme.accentSubtle }]}>
              <Ionicons name="shuffle" size={40} color={theme.accent} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>
              Ready to Discover?
            </Text>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Tap the button below and let us pick{'\n'}the perfect name for you
            </Text>
            <View style={styles.emptyFeatures}>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={20} color={theme.accent} />
                <Text style={[styles.featureText, { color: theme.textSecondary }]}>
                  Truly random selection
                </Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={20} color={theme.accent} />
                <Text style={[styles.featureText, { color: theme.textSecondary }]}>
                  {selectedGender === 'boy' ? '7,948' : '6,936'} names to choose from
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Choose Button */}
        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <TouchableOpacity
            style={[
              styles.chooseButton,
              {
                backgroundColor: theme.accent,
                shadowColor: theme.accent,
              },
            ]}
            onPress={() => {
              animateButton();
              chooseName();
            }}
            activeOpacity={0.9}
            disabled={isChoosing}
            accessibilityLabel="Choose a random name"
            accessibilityRole="button"
          >
            <View style={styles.buttonContent}>
              <Ionicons name="shuffle" size={24} color="#FFFFFF" />
              <Text style={styles.chooseButtonText}>
                {isChoosing
                  ? 'Choosing...'
                  : chosenName
                  ? 'Choose Another'
                  : 'Choose a Name'}
              </Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Hint */}
        {chosenName && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <View style={styles.hintContainer}>
              <Ionicons name="information-circle-outline" size={16} color={theme.textTertiary} />
              <Text style={[styles.hint, { color: theme.textTertiary }]}>
                Love it? Tap the heart to save to favorites
              </Text>
            </View>
          </Animated.View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 8,
    justifyContent: 'space-between',
  },
  headerContainer: {
    overflow: 'hidden',
  },
  header: {
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 20,
  },
  nameCard: {
    flex: 1,
    marginVertical: 12,
  },
  nameCardInner: {
    flex: 1,
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  cardGradientTop: {
    height: 40,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
  },
  nameContent: {
    flex: 1,
    padding: 20,
    paddingTop: 4,
  },
  nameHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  nameTextContainer: {
    flex: 1,
    marginRight: 12,
  },
  englishName: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1,
    marginBottom: 6,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  favoriteButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scriptNamesContainer: {
    marginBottom: 20,
    gap: 10,
  },
  scriptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  scriptLabel: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    width: 45,
  },
  scriptName: {
    fontSize: 20,
    textAlign: 'left',
    writingDirection: 'rtl',
    lineHeight: 26,
    flex: 1,
  },
  meaningContainer: {
    borderRadius: 14,
    padding: 14,
  },
  meaningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  meaningLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  meaning: {
    fontSize: 14,
    lineHeight: 20,
  },
  emptyCard: {
    flex: 1,
    borderRadius: 24,
    padding: 24,
    marginVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  emptyFeatures: {
    gap: 12,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  featureText: {
    fontSize: 14,
  },
  chooseButton: {
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  chooseButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  hintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  hint: {
    fontSize: 13,
    textAlign: 'center',
  },
});

