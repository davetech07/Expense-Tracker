import { CategoryType } from '../types/expense';

export const CATEGORIES: CategoryType[] = [
  'Food',
  'Transport',
  'Entertainment',
  'Shopping',
  'Bills',
  'Healthcare',
  'Other',
];

export const CATEGORY_COLORS: Record<CategoryType, string> = {
  Food: '#FF6B6B',
  Transport: '#4ECDC4',
  Entertainment: '#FFE66D',
  Shopping: '#95E1D3',
  Bills: '#F38181',
  Healthcare: '#AA96DA',
  Other: '#FCBAD3',
};
