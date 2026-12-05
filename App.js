import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from './src/components/ui';
import { BasketProvider } from './src/lib/BasketProvider';
import BasketScreen from './src/screens/BasketScreen';
import EditGameScreen from './src/screens/EditGameScreen';
import SearchScreen from './src/screens/SearchScreen';
import SummaryScreen from './src/screens/SummaryScreen';

const Stack = createNativeStackNavigator();

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background, card: colors.background,
    text: colors.text, border: colors.border, primary: colors.accent,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <BasketProvider>
        <NavigationContainer theme={theme}>
          <StatusBar style="light" />
          <Stack.Navigator id="GameBasket" initialRouteName="Basket" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Basket" component={BasketScreen} />
            <Stack.Screen name="AddGame" component={SearchScreen} />
            <Stack.Screen name="EditGame" component={EditGameScreen} />
            <Stack.Screen name="Summary" component={SummaryScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </BasketProvider>
    </SafeAreaProvider>
  );
}
