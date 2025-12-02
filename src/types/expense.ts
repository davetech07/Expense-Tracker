export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string; // ISO date format (YYYY-MM-DD)
}

export type CategoryType = 'Food' | 'Transport' | 'Entertainment' | 'Shopping' | 'Bills' | 'Healthcare' | 'Other';

export interface ExpenseFilter {
  category?: string;
  dateRange?: 'today' | 'week' | 'all';
}
