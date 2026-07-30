import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FinanceProvider } from '@/context/FinanceContext';
import { palette } from '@/components/ui';

export default function RootLayout() {
  return (
    <FinanceProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: palette.background },
          headerTintColor: palette.text,
          contentStyle: { backgroundColor: palette.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ title: 'First setup' }} />
        <Stack.Screen name="dashboard" options={{ title: 'Financial Compass' }} />
        <Stack.Screen name="transaction" options={{ title: 'Add transaction' }} />
        <Stack.Screen name="accounts" options={{ title: 'Accounts' }} />
        <Stack.Screen name="goals" options={{ title: 'Goals' }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
      </Stack>
    </FinanceProvider>
  );
}
