import { Neutral, Ruby } from './colors';

export type ThemeTokens = {
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  accent: string;
  accentActive: string;
  accentSubtle: string;
  inputBg: string;
  isDark: boolean;
};

export const lightTheme: ThemeTokens = {
  background: Neutral[50],
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  border: Neutral[200],
  textPrimary: Neutral[900],
  textSecondary: Neutral[700],
  textTertiary: Neutral[500],
  accent: Ruby[600],
  accentActive: Ruby[700],
  accentSubtle: Ruby[100],
  inputBg: Neutral[100],
  isDark: false,
};

export const darkTheme: ThemeTokens = {
  background: Neutral[950],
  surface: Neutral[900],
  surfaceElevated: '#111C33',
  border: Neutral[800],
  textPrimary: Neutral[50],
  textSecondary: Neutral[300],
  textTertiary: '#94A3B8',
  accent: Ruby[500],
  accentActive: Ruby[600],
  accentSubtle: '#4C0519',
  inputBg: '#0B1326',
  isDark: true,
};

