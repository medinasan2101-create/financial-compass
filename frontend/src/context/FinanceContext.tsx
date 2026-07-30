import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Account, FinanceState, Goal, Profile, Transaction } from '@/types/finance';

const STORAGE_KEY = 'financial-compass-state-v1';

const emptyState: FinanceState = {
  onboardingComplete: false,
  profile: null,
  accounts: [],
  transactions: [],
  goals: [],
};

type FinanceContextValue = FinanceState & {
  hydrated: boolean;
  completeOnboarding: (profile: Profile, savings: number) => void;
  addAccount: (account: Omit<Account, 'id'>) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt'>) => void;
  addGoal: (goal: Omit<Goal, 'id'>) => void;
  resetAllData: () => void;
};

const FinanceContext = createContext<FinanceContextValue | null>(null);

const createId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export function FinanceProvider({ children }: React.PropsWithChildren) {
  const [state, setState] = useState<FinanceState>(emptyState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setState(JSON.parse(raw));
      })
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (hydrated) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const completeOnboarding = (profile: Profile, savings: number) => {
    const savingsAccount: Account = {
      id: createId(),
      name: 'Current savings',
      type: 'bank',
      balance: savings,
    };
    const emergencyGoal: Goal = {
      id: createId(),
      name: 'Emergency fund',
      target: profile.emergencyTarget,
      current: savings,
    };
    setState({
      onboardingComplete: true,
      profile,
      accounts: savings > 0 ? [savingsAccount] : [],
      transactions: [],
      goals: [emergencyGoal],
    });
  };

  const addAccount = (account: Omit<Account, 'id'>) =>
    setState((current) => ({
      ...current,
      accounts: [...current.accounts, { ...account, id: createId() }],
    }));

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'createdAt'>) =>
    setState((current) => {
      const signedAmount = transaction.type === 'income' ? transaction.amount : -transaction.amount;
      return {
        ...current,
        transactions: [
          { ...transaction, id: createId(), createdAt: new Date().toISOString() },
          ...current.transactions,
        ],
        accounts: current.accounts.map((account) =>
          account.id === transaction.accountId
            ? { ...account, balance: account.balance + signedAmount }
            : account
        ),
      };
    });

  const addGoal = (goal: Omit<Goal, 'id'>) =>
    setState((current) => ({
      ...current,
      goals: [...current.goals, { ...goal, id: createId() }],
    }));

  const resetAllData = () => setState(emptyState);

  const value = useMemo(
    () => ({
      ...state,
      hydrated,
      completeOnboarding,
      addAccount,
      addTransaction,
      addGoal,
      resetAllData,
    }),
    [state, hydrated]
  );

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const value = useContext(FinanceContext);
  if (!value) throw new Error('useFinance must be used inside FinanceProvider');
  return value;
}
