import { useState } from 'react';
import { Alert, ScrollView, Text } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, Field, Heading, Label, Screen, palette } from '@/components/ui';
import { useFinance } from '@/context/FinanceContext';

const numberFrom = (value: string) => Number(value.replace(/\D/g, '')) || 0;

export default function Onboarding() {
  const { completeOnboarding } = useFinance();
  const [income, setIncome] = useState('');
  const [personal, setPersonal] = useState('');
  const [home, setHome] = useState('');
  const [savings, setSavings] = useState('');
  const [target, setTarget] = useState('');

  const submit = () => {
    const profile = {
      monthlyIncome: numberFrom(income),
      personalSpendingLimit: numberFrom(personal),
      householdContribution: numberFrom(home),
      emergencyTarget: numberFrom(target),
    };
    if (!profile.monthlyIncome || !profile.emergencyTarget) {
      Alert.alert('Missing information', 'Enter your income and emergency-fund target.');
      return;
    }
    completeOnboarding(profile, numberFrom(savings));
    router.replace('/dashboard');
  };

  return (
    <ScrollView style={{ backgroundColor: palette.background }} contentContainerStyle={{ flexGrow: 1 }}>
      <Screen>
        <Heading>Let’s build your real plan</Heading>
        <Text style={{ color: palette.muted, fontSize: 16, lineHeight: 23 }}>
          Nothing is preloaded. Enter each value yourself so the dashboard always reflects your real situation.
        </Text>
        <Card>
          <Label>Monthly net income</Label>
          <Field value={income} onChangeText={setIncome} keyboardType="numeric" placeholder="Example: 4300000" />
          <Label>Personal monthly spending ceiling</Label>
          <Field value={personal} onChangeText={setPersonal} keyboardType="numeric" placeholder="Example: 1000000" />
          <Label>Monthly household contribution</Label>
          <Field value={home} onChangeText={setHome} keyboardType="numeric" placeholder="Example: 1000000" />
          <Label>Current savings</Label>
          <Field value={savings} onChangeText={setSavings} keyboardType="numeric" placeholder="Example: 3000000" />
          <Label>Emergency-fund target</Label>
          <Field value={target} onChangeText={setTarget} keyboardType="numeric" placeholder="Example: 12000000" />
        </Card>
        <Button title="Create my dashboard" onPress={submit} />
      </Screen>
    </ScrollView>
  );
}
