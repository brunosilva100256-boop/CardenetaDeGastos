import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { ExpensesProvider } from '@/src/context/ExpensesContext';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <ExpensesProvider>
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Lista de gastos' }} />
          <Stack.Screen name="form" options={{ title: 'Novo gasto' }} />
        </Stack>
      </ExpensesProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
