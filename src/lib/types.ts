export type ExpenseCategory = 'Food' | 'Travel' | 'Shopping' | 'Bills' | 'Other';
export type PaymentMethod = 'Credit Card' | 'Debit Card' | 'Cash' | 'Online';

export type Expense = {
  id: string;
  category: ExpenseCategory;
  amount: number;
  date: Date;
  paymentMethod: PaymentMethod;
  notes: string;
};

export type Goal = {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
};
