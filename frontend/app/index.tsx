import { Redirect } from 'expo-router';
import { ActivityIndicator } from 'react-native';
import { Screen, palette } from '@/components/ui';
import { useFinance } from '@/context/FinanceContext';

export default function Index() {
  const { hydrated, onboardingComplete } = useFinance();
  if (!hydrated) {
    return (
      <Screen>
        <ActivityIndicator color={palette.accent} size="large" />
      </Screen>
    );
  }
  return <Redirect href={onboardingComplete ? '/dashboard' : '/onboarding'} />;
}
