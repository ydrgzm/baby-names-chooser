# Baby Names Chooser

A sleek, modern React Native mobile app for browsing and choosing baby names. Features an offline-first design with thousands of boy and girl names in English and Arabic, complete with meanings.

## Features

- 📱 **Offline-First**: All names are bundled with the app - no internet required
- 🎲 **Name Chooser**: Random name picker - let fate decide the perfect name!
- 🔍 **Smart Search**: Search across English names, Arabic names, and meanings
- 🔤 **A-Z Filter**: Quick filtering by first letter
- ⚡ **Fast Performance**: Virtualized lists with FlashList for smooth scrolling
- ❤️ **Favorites**: Save your favorite names locally
- 🌓 **Dark Mode**: Beautiful light and dark themes with Ruby accent
- 🌐 **Bilingual**: English and Arabic names with RTL text support
- ♿ **Accessible**: Full accessibility support with labels and hints
- 📤 **Share**: Copy or share name cards

## Tech Stack

- **Framework**: Expo (React Native)
- **Navigation**: expo-router
- **State Management**: Zustand
- **Storage**: AsyncStorage
- **UI Components**: Custom components with modern design
- **Lists**: @shopify/flash-list for performance
- **Bottom Sheets**: @gorhom/bottom-sheet
- **CSV Parsing**: papaparse
- **Language**: TypeScript

## Project Structure

```
baby-names-chooser/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab screens
│   │   ├── browse.tsx     # Main browse screen
│   │   ├── favorites.tsx  # Favorites screen
│   │   └── settings.tsx   # Settings screen
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Entry point
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── AlphabetChips.tsx
│   │   ├── AppInitializer.tsx
│   │   ├── EmptyState.tsx
│   │   ├── GenderToggle.tsx
│   │   ├── NameDetailSheet.tsx
│   │   ├── NameRowCard.tsx
│   │   └── SearchBar.tsx
│   ├── data/             # Data layer
│   │   ├── indexByLetter.ts
│   │   ├── loadCsv.ts
│   │   ├── nameModel.ts
│   │   ├── normalizeArabic.ts
│   │   └── search.ts
│   ├── state/            # State management
│   │   ├── favoritesStore.ts
│   │   ├── namesStore.ts
│   │   └── settingsStore.ts
│   └── theme/            # Design system
│       ├── colors.ts
│       ├── tokens.ts
│       └── ThemeProvider.tsx
└── assets/
    └── data/             # CSV data files
        ├── boys.csv
        └── girls.csv
```

## CSV Format

The app expects CSV files with the following columns:

```csv
Name,Arabic Name,Meaning
Omar,عُمَر,"Long-lived; flourishing"
```

Alternative column names are also supported:
- `english_name`, `arabic_name`, `meaning`

## Design System

### Color Palette

**Ruby Accent**:
- Primary: `#E11D48`
- Active: `#BE123C`
- Subtle: `#FFE4E6` (light) / `#4C0519` (dark)

**Neutral Base**:
- Cool slate tones from `#0B1220` (darkest) to `#F8FAFC` (lightest)

### Typography
- Clean sans-serif for English
- System Arabic font with RTL support
- Clear hierarchy with size and weight

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (or Expo Go app)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your preferred platform:
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Scan QR code with Expo Go app

## Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web

## Features in Detail

### Browse Screen
- Search across all fields (English, Arabic, meaning)
- Filter by gender (Boy/Girl)
- Filter by first letter (A-Z)
- Tap any name to view full details
- Quick favorite with heart icon

### Name Chooser (NEW!)
- Random name picker with smooth animations
- Choose between boy or girl names
- Displays full name details (English, Arabic, meaning)
- Quick favorite from the chooser
- Perfect for indecisive parents!

### Favorites Screen
- View all favorited names
- Same search and filter capabilities
- Persists across app restarts

### Settings Screen
- Theme selection (System/Light/Dark)
- Search mode (All fields/English only)
- Data statistics
- App version info

### Name Details Sheet
- Full name information
- Copy English or Arabic name
- Share name card
- Add/remove from favorites

## Data

The app includes:
- **7,900+ boy names** (from `boy_names.csv`)
- **23+ girl names** (sample in `girls.csv`, can be expanded)

All names include:
- English transliteration
- Arabic script (with RTL support)
- Meaning/description

## Performance Optimizations

- **FlashList** for efficient list rendering
- **Memoized** filtering and search
- **Indexed** names by first letter
- **Virtualized** lists for smooth scrolling
- **Optimized** re-renders with Zustand

## Accessibility

- Full screen reader support
- Descriptive accessibility labels
- Proper button roles and states
- High contrast support
- Dynamic type support
- 44pt+ touch targets

## Future Enhancements

- [ ] User-editable names database
- [ ] Export favorites to file
- [ ] Multiple list support (shortlists)
- [ ] Name comparison feature
- [ ] Pronunciation audio
- [ ] Name origins/etymology
- [ ] More languages
- [ ] Cloud sync (optional)

## License

Private project.

## Contributing

This is a personal project. Feel free to fork and adapt for your needs.

