import { Alert, Text } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, Label, Screen, palette } from '@/components/ui';
import { useFinance } from '@/context/FinanceContext';

export default function SettingsScreen() {
  const { resetAllData } = useFinance();

  const reset = () =>
    Alert.alert('Reset all data?', 'This removes your locally stored profile, accounts, goals, and transactions.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: () => {
          resetAllData();
          router.replace('/');
        },
      },
    ]);

  return (
    <Screen>
      <Card>
        <Label>Where your information is stored</Label>
        <Text style={{ color: palette.text, lineHeight: 22 }}>
          Version 1 stores information only on this device or browser. Cloud synchronization will be added later.
        </Text>
      </Card>
      <Button title="Reset all local data" onPress={reset} secondary />
    </Screen>
  );
}
