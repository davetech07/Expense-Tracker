import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useExpenses } from '../contexts/ExpenseContext';
import ExpenseCard from '../components/ExpenseCard';
import SummaryCard from '../components/SummaryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { groupExpensesByDate } from '../utils/dateHelpers';

const HomeScreen: React.FC = () => {
  const router = useRouter();
  const {
    filteredExpenses,
    deleteExpense,
    getTotalAmount,
    getDailyTotal,
    getWeeklyTotal,
    loading,
    filter,
    clearFilter,
  } = useExpenses();

  const handleDeleteExpense = (id: string) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteExpense(id),
        },
      ]
    );
  };

  const hasActiveFilter = filter.category || filter.dateRange;

  if (loading) {
    return <LoadingSpinner />;
  }

  const groupedExpenses = groupExpensesByDate(filteredExpenses);
  const dateGroups = Object.keys(groupedExpenses).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <View style={styles.container}>
      {/* Summary Section */}
      <View style={styles.summaryContainer}>
        <SummaryCard
          title={hasActiveFilter ? "Filtered Total" : "Total Spending"}
          amount={getTotalAmount()}
          color="#FF6B6B"
        />
        {!hasActiveFilter && (
          <View style={styles.row}>
            <View style={styles.halfCard}>
              <SummaryCard
                title="Today"
                amount={getDailyTotal()}
                color="#4ECDC4"
              />
            </View>
            <View style={styles.halfCard}>
              <SummaryCard
                title="This Week"
                amount={getWeeklyTotal()}
                color="#FFE66D"
              />
            </View>
          </View>
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={() => router.push('/add-expense')}
        >
          <Text style={styles.primaryButtonText}>+ Add Expense</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() => router.push('/filter')}
        >
          <Text style={styles.secondaryButtonText}>
            {hasActiveFilter ? '✓ Filter Active' : 'Filter'}
          </Text>
        </TouchableOpacity>
        {hasActiveFilter && (
          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={clearFilter}
          >
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Expenses List */}
      {filteredExpenses.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            {hasActiveFilter
              ? 'No expenses found with current filters'
              : 'No expenses yet. Add your first expense!'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={dateGroups}
          keyExtractor={(date) => date}
          renderItem={({ item: date }) => (
            <View key={date}>
              <Text style={styles.dateHeader}>{date}</Text>
              {groupedExpenses[date].map((expense) => (
                <ExpenseCard
                  key={expense.id}
                  expense={expense}
                  onDelete={handleDeleteExpense}
                />
              ))}
            </View>
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  summaryContainer: {
    paddingTop: 16,
  },
  row: {
    flexDirection: 'row',
    marginHorizontal: 16,
  },
  halfCard: {
    flex: 1,
    marginHorizontal: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 16,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  primaryButton: {
    backgroundColor: '#4ECDC4',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#4ECDC4',
  },
  secondaryButtonText: {
    color: '#4ECDC4',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#FF6B6B',
    flex: 0.5,
  },
  clearButtonText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: '600',
  },
  dateHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  listContent: {
    paddingBottom: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});

export default HomeScreen;
