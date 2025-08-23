import type { Expense, Goal } from './types';

export const MOCK_EXPENSES: Expense[] = [
  { id: '1', category: 'Food', amount: 25.50, date: new Date('2024-07-20'), paymentMethod: 'Credit Card', notes: 'Lunch with colleagues' },
  { id: '2', category: 'Shopping', amount: 150.00, date: new Date('2024-07-20'), paymentMethod: 'Debit Card', notes: 'New shoes' },
  { id: '3', category: 'Travel', amount: 45.00, date: new Date('2024-07-19'), paymentMethod: 'Online', notes: 'Train ticket' },
  { id: '4', category: 'Bills', amount: 75.00, date: new Date('2024-07-18'), paymentMethod: 'Online', notes: 'Internet bill' },
  { id: '5', category: 'Food', amount: 12.00, date: new Date('2024-07-18'), paymentMethod: 'Cash', notes: 'Coffee' },
  { id: '6', category: 'Other', amount: 200.00, date: new Date('2024-07-17'), paymentMethod: 'Credit Card', notes: 'Concert tickets' },
  { id: '7', category: 'Shopping', amount: 35.99, date: new Date('2024-07-16'), paymentMethod: 'Debit Card', notes: 'Groceries' },
  { id: '8', category: 'Food', amount: 80.20, date: new Date('2024-07-15'), paymentMethod: 'Credit Card', notes: 'Dinner date' },
];

export const MOCK_GOALS: Goal[] = [
  { id: 'g1', name: 'Vacation to Japan', targetAmount: 5000, currentAmount: 2500, targetDate: new Date('2025-06-01') },
  { id: 'g2', name: 'New Laptop', targetAmount: 1500, currentAmount: 1200, targetDate: new Date('2024-10-01') },
  { id: 'g3', name: 'Emergency Fund', targetAmount: 10000, currentAmount: 3000, targetDate: new Date('2025-01-01') },
];
