import { Stack } from 'expo-router';
import { DarkTheme, ThemeProvider } from 'expo-router/react-navigation';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../components/ui';
import { BasketProvider } from '../lib/BasketProvider';

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background, card: colors.background,
    text: colors.text, border: colors.border, primary: colors.accent,
  },
};

export const unstable_settings = { anchor: 'index' };

export default function RootLayout() {
  return (
    <BasketProvider>
      <ThemeProvider value={theme}>
        <StatusBar style="light" />
        <Stack id="main-stack" screenOptions={{ headerShown: false }} />
      </ThemeProvider>
    </BasketProvider>
  );
}
