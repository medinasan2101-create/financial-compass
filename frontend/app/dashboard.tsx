import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, Heading, Label, Screen, formatCop, palette } from '@/components/ui';
import { useFinance } from '@/context/FinanceContext';

export default function Dashboard() {
  const { profile, accounts, transactions, goals } = useFinance();
  if (!profile) return null;

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
  const plannedOutflow = profile.personalSpendingLimit + profile.householdContribution;
  const plannedSurplus = Math.max(0, profile.monthlyIncome - plannedOutflow);
  const emergency = goals.find((goal) => goal.name === 'Emergency fund');
  const progress = emergency ? Math.min(100, (emergency.current / emergency.target) * 100) : 0;

  return (
    <ScrollView style={{ backgroundColor: palette.background }} contentContainerStyle={{ flexGrow: 1 }}>
      <Screen>
        <Heading>Your month at a glance</Heading>
        <View style={styles.grid}>
          <Card>
            <Label>Monthly income</Label>
            <Text style={styles.value}>{formatCop(profile.monthlyIncome)}</Text>
          </Card>
          <Card>
            <Label>Planned surplus</Label>
            <Text style={styles.value}>{formatCop(plannedSurplus)}</Text>
          </Card>
          <Card>
            <Label>Total account balance</Label>
            <Text style={styles.value}>{formatCop(totalBalance)}</Text>
          </Card>
        </View>

        <Card>
          <Label>Emergency fund</Label>
          <Text style={styles.value}>
            {formatCop(emergency?.current ?? 0)} / {formatCop(emergency?.target ?? 0)}
          </Text>
          <View style={styles.track}>
            <View style={[styles.progress, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.muted}>{progress.toFixed(0)}% complete</Text>
        </Card>

        <Card>
          <Label>This month’s starting recommendation</Label>
          <Text style={styles.recommendation}>
            Reserve {formatCop(plannedOutflow)} for personal and household needs. Direct most of the remaining{' '}
            {formatCop(plannedSurplus)} toward your emergency fund until the target is complete.
          </Text>
        </Card>

        <Button title="Add income or expense" onPress={() => router.push('/transaction')} />
        <Button title="View accounts" onPress={() => router.push('/accounts')} secondary />
        <Button title="View goals" onPress={() => router.push('/goals')} secondary />
        <Button title="Settings" onPress={() => router.push('/settings')} secondary />

        <Card>
          <Label>Recent transactions</Label>
          {transactions.length === 0 ? (
            <Text style={styles.muted}>No transactions yet. Add your first paycheck when it arrives.</Text>
          ) : (
            transactions.slice(0, 5).map((item) => (
              <View key={item.id} style={styles.row}>
                <Text style={styles.rowText}>{item.description}</Text>
                <Text style={item.type === 'income' ? styles.income : styles.expense}>
                  {item.type === 'income' ? '+' : '-'} {formatCop(item.amount)}
                </Text>
              </View>
            ))
          )}
        </Card>
      </Screen>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 12 },
  value: { color: palette.text, fontSize: 24, fontWeight: '800' },
  muted: { color: palette.muted, lineHeight: 21 },
  recommendation: { color: palette.text, fontSize: 16, lineHeight: 24 },
  track: { height: 10, borderRadius: 8, backgroundColor: palette.cardAlt, overflow: 'hidden' },
  progress: { height: '100%', backgroundColor: palette.accent },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  rowText: { color: palette.text, flex: 1 },
  income: { color: palette.accent, fontWeight: '700' },
  expense: { color: palette.danger, fontWeight: '700' },
});
