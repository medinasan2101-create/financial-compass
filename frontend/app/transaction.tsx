import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, Field, Label, Screen, palette } from '@/components/ui';
import { useFinance } from '@/context/FinanceContext';
import { TransactionType } from '@/types/finance';

const numberFrom = (value: string) => Number(value.replace(/\D/g, '')) || 0;

export default function TransactionScreen() {
  const { accounts, addTransaction } = useFinance();
  const [type, setType] = useState<TransactionType>('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [accountId, setAccountId] = useState(accounts[0]?.id ?? '');

  const save = () => {
    if (!description || !numberFrom(amount) || !accountId) {
      Alert.alert('Missing information', 'Enter a description, amount, and account.');
      return;
    }
    addTransaction({ description, amount: numberFrom(amount), type, category: category || 'Other', accountId });
    router.back();
  };

  return (
    <ScrollView style={{ backgroundColor: palette.background }} contentContainerStyle={{ flexGrow: 1 }}>
      <Screen>
        <Card>
          <Label>Transaction type</Label>
          <View style={styles.switchRow}>
            {(['expense', 'income'] as TransactionType[]).map((option) => (
              <Pressable
                key={option}
                onPress={() => setType(option)}
                style={[styles.choice, type === option && styles.selected]}
              >
                <Text style={[styles.choiceText, type === option && styles.selectedText]}>{option}</Text>
              </Pressable>
            ))}
          </View>
          <Label>Description</Label>
          <Field value={description} onChangeText={setDescription} placeholder="Groceries, salary, transport..." />
          <Label>Amount</Label>
          <Field value={amount} onChangeText={setAmount} keyboardType="numeric" placeholder="0" />
          <Label>Category</Label>
          <Field value={category} onChangeText={setCategory} placeholder="Home, food, salary..." />
          <Label>Account</Label>
          {accounts.map((account) => (
            <Pressable key={account.id} onPress={() => setAccountId(account.id)} style={styles.account}>
              <Text style={{ color: accountId === account.id ? palette.accent : palette.text }}>
                {accountId === account.id ? '● ' : '○ '} {account.name}
              </Text>
            </Pressable>
          ))}
          {accounts.length === 0 && (
            <Text style={{ color: palette.danger }}>Create an account before adding a transaction.</Text>
          )}
        </Card>
        <Button title="Save transaction" onPress={save} />
      </Screen>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  switchRow: { flexDirection: 'row', gap: 10 },
  choice: { flex: 1, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: palette.border },
  selected: { backgroundColor: palette.accent },
  choiceText: { color: palette.text, textAlign: 'center', textTransform: 'capitalize', fontWeight: '700' },
  selectedText: { color: '#07140E' },
  account: { paddingVertical: 8 },
});
