import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, Field, Label, Screen, formatCop, palette } from '@/components/ui';
import { useFinance } from '@/context/FinanceContext';

const numberFrom = (value: string) => Number(value.replace(/\D/g, '')) || 0;

export default function GoalsScreen() {
  const { goals, addGoal } = useFinance();
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [current, setCurrent] = useState('');

  const save = () => {
    if (!name || !numberFrom(target)) return Alert.alert('Missing information', 'Enter a name and target.');
    addGoal({ name, target: numberFrom(target), current: numberFrom(current) });
    setName('');
    setTarget('');
    setCurrent('');
  };

  return (
    <ScrollView style={{ backgroundColor: palette.background }} contentContainerStyle={{ flexGrow: 1 }}>
      <Screen>
        {goals.map((goal) => {
          const progress = Math.min(100, (goal.current / goal.target) * 100);
          return (
            <Card key={goal.id}>
              <Label>{goal.name}</Label>
              <Text style={styles.value}>{formatCop(goal.current)} / {formatCop(goal.target)}</Text>
              <View style={styles.track}><View style={[styles.progress, { width: `${progress}%` }]} /></View>
            </Card>
          );
        })}
        <Card>
          <Label>Goal name</Label>
          <Field value={name} onChangeText={setName} placeholder="House down payment" />
          <Label>Target amount</Label>
          <Field value={target} onChangeText={setTarget} keyboardType="numeric" placeholder="0" />
          <Label>Already saved</Label>
          <Field value={current} onChangeText={setCurrent} keyboardType="numeric" placeholder="0" />
          <Button title="Add goal" onPress={save} />
        </Card>
      </Screen>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  value: { color: palette.text, fontSize: 20, fontWeight: '800' },
  track: { height: 10, borderRadius: 8, backgroundColor: palette.cardAlt, overflow: 'hidden' },
  progress: { height: '100%', backgroundColor: palette.accent },
});
