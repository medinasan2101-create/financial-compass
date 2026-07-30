import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, Field, Label, Screen, formatCop, palette } from '@/components/ui';
import { useFinance } from '@/context/FinanceContext';

const numberFrom = (value: string) => Number(value.replace(/\D/g, '')) || 0;

export default function AccountsScreen() {
  const { accounts, addAccount } = useFinance();
  const [name, setName] = useState('');
  const [balance, setBalance] = useState('');

  const save = () => {
    if (!name) return Alert.alert('Missing name', 'Give the account a clear name.');
    addAccount({ name, balance: numberFrom(balance), type: 'bank' });
    setName('');
    setBalance('');
  };

  return (
    <ScrollView style={{ backgroundColor: palette.background }} contentContainerStyle={{ flexGrow: 1 }}>
      <Screen>
        {accounts.map((account) => (
          <Card key={account.id}>
            <Label>{account.name}</Label>
            <Text style={styles.value}>{formatCop(account.balance)}</Text>
          </Card>
        ))}
        <Card>
          <Label>New account name</Label>
          <Field value={name} onChangeText={setName} placeholder="Bancolombia, Nu, cash, Wenia..." />
          <Label>Current balance</Label>
          <Field value={balance} onChangeText={setBalance} keyboardType="numeric" placeholder="0" />
          <Button title="Add account" onPress={save} />
        </Card>
      </Screen>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  value: { color: palette.text, fontSize: 24, fontWeight: '800' },
});
