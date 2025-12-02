import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { Expense, ExpenseFilter } from '../types/expense';
import { StorageService } from '../utils/storage';
import { isToday, isThisWeek } from '../utils/dateHelpers';

interface ExpenseContextType {
  expenses: Expense[];
  filteredExpenses: Expense[];
  filter: ExpenseFilter;
  addExpense: (expense: Omit<Expense, 'id'>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  setFilter: (filter: ExpenseFilter) => void;
  clearFilter: () => void;
  getTotalAmount: () => number;
  getDailyTotal: () => number;
  getWeeklyTotal: () => number;
  loading: boolean;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const ExpenseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const [filter, setFilterState] = useState<ExpenseFilter>({});
  const [loading, setLoading] = useState(true);

  // Load expenses on mount
  useEffect(() => {
    loadExpenses();
  }, []);

  // Apply filters whenever expenses or filter changes
  useEffect(() => {
    applyFilters();
  }, [expenses, filter]);

  const loadExpenses = async () => {
    try {
      setLoading(true);
      const loadedExpenses = await StorageService.loadExpenses();
      // Sort by date descending
      const sorted = loadedExpenses.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setExpenses(sorted);
    } catch (error) {
      console.error('Failed to load expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const addExpense = async (expenseData: Omit<Expense, 'id'>) => {
    try {
      const newExpense: Expense = {
        ...expenseData,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      };
      const updatedExpenses = [newExpense, ...expenses];
      setExpenses(updatedExpenses);
      await StorageService.saveExpenses(updatedExpenses);
    } catch (error) {
      console.error('Failed to add expense:', error);
      throw error;
    }
  };

  const deleteExpense = async (id: string) => {
    try {
      const updatedExpenses = expenses.filter(expense => expense.id !== id);
      setExpenses(updatedExpenses);
      await StorageService.saveExpenses(updatedExpenses);
    } catch (error) {
      console.error('Failed to delete expense:', error);
      throw error;
    }
  };

  const applyFilters = () => {
    let filtered = [...expenses];

    // Filter by category
    if (filter.category) {
      filtered = filtered.filter(expense => expense.category === filter.category);
    }

    // Filter by date range
    if (filter.dateRange === 'today') {
      filtered = filtered.filter(expense => isToday(expense.date));
    } else if (filter.dateRange === 'week') {
      filtered = filtered.filter(expense => isThisWeek(expense.date));
    }

    setFilteredExpenses(filtered);
  };

  const setFilter = (newFilter: ExpenseFilter) => {
    setFilterState(newFilter);
  };

  const clearFilter = () => {
    setFilterState({});
  };

  const getTotalAmount = () => {
    return filteredExpenses.reduce((total, expense) => total + expense.amount, 0);
  };

  const getDailyTotal = () => {
    return expenses
      .filter(expense => isToday(expense.date))
      .reduce((total, expense) => total + expense.amount, 0);
  };

  const getWeeklyTotal = () => {
    return expenses
      .filter(expense => isThisWeek(expense.date))
      .reduce((total, expense) => total + expense.amount, 0);
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        filteredExpenses,
        filter,
        addExpense,
        deleteExpense,
        setFilter,
        clearFilter,
        getTotalAmount,
        getDailyTotal,
        getWeeklyTotal,
        loading,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};
