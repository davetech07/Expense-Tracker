import { Stack } from 'expo-router';
import { ExpenseProvider } from '../src/contexts/ExpenseContext';

export default function RootLayout() {
  return (
    <ExpenseProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: 'Expense Tracker',
            headerStyle: { backgroundColor: '#4ECDC4' },
            headerTintColor: '#fff',
          }}
        />
        <Stack.Screen
          name="add-expense"
          options={{
            title: 'Add Expense',
            headerStyle: { backgroundColor: '#4ECDC4' },
            headerTintColor: '#fff',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="filter"
          options={{
            title: 'Filter Expenses',
            headerStyle: { backgroundColor: '#4ECDC4' },
            headerTintColor: '#fff',
            headerBackTitle: 'Back',
          }}
        />
      </Stack>
    </ExpenseProvider>
  );
}
