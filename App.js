import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { COLORS } from './src/constants/theme';
import { CharacterProvider } from './src/context/CharacterContext';
import { TeamProvider } from './src/context/TeamContext';
import RootNavigator from './src/navigation/RootNavigator';

const AppNavTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
    card: COLORS.surface,
    text: COLORS.text,
    border: COLORS.border,
    notification: COLORS.primary,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <CharacterProvider>
        <TeamProvider>
          <NavigationContainer theme={AppNavTheme}>
            <StatusBar style="light" />
            <RootNavigator />
          </NavigationContainer>
        </TeamProvider>
      </CharacterProvider>
    </SafeAreaProvider>
  );
}
