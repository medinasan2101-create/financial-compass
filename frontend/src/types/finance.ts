export type TransactionType = 'income' | 'expense';

export interface Profile {
  monthlyIncome: number;
  personalSpendingLimit: number;
  householdContribution: number;
  emergencyTarget: number;
}

export interface Account {
  id: string;
  name: string;
  type: 'cash' | 'bank' | 'usd' | 'investment';
  balance: number;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  accountId: string;
  createdAt: string;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
}

export interface FinanceState {
  onboardingComplete: boolean;
  profile: Profile | null;
  accounts: Account[];
  transactions: Transaction[];
  goals: Goal[];
}
