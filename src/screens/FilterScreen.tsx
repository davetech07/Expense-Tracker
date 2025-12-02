import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useExpenses } from '../contexts/ExpenseContext';
import { CATEGORIES } from '../constants/categories';
import { ExpenseFilter } from '../types/expense';

const FilterScreen: React.FC = () => {
  const router = useRouter();
  const { filter, setFilter, clearFilter } = useExpenses();

  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(
    filter.category
  );
  const [selectedDateRange, setSelectedDateRange] = useState<
    'today' | 'week' | 'all' | undefined
  >(filter.dateRange);

  const handleApplyFilter = () => {
    const newFilter: ExpenseFilter = {};

    if (selectedCategory) {
      newFilter.category = selectedCategory;
    }

    if (selectedDateRange && selectedDateRange !== 'all') {
      newFilter.dateRange = selectedDateRange;
    }

    setFilter(newFilter);
    router.back();
  };

  const handleClearFilter = () => {
    setSelectedCategory(undefined);
    setSelectedDateRange(undefined);
    clearFilter();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Date Range Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Date Range</Text>
          <View style={styles.optionsContainer}>
            {['today', 'week', 'all'].map((range) => (
              <TouchableOpacity
                key={range}
                style={[
                  styles.optionButton,
                  selectedDateRange === range && styles.optionButtonActive,
                ]}
                onPress={() =>
                  setSelectedDateRange(range as 'today' | 'week' | 'all')
                }
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedDateRange === range && styles.optionTextActive,
                  ]}
                >
                  {range === 'today'
                    ? 'Today'
                    : range === 'week'
                    ? 'This Week'
                    : 'All Time'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Category Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category</Text>
          <View style={styles.categoryContainer}>
            <TouchableOpacity
              style={[
                styles.categoryButton,
                !selectedCategory && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(undefined)}
            >
              <Text
                style={[
                  styles.categoryText,
                  !selectedCategory && styles.categoryTextActive,
                ]}
              >
                All Categories
              </Text>
            </TouchableOpacity>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryButton,
                  selectedCategory === cat && styles.categoryButtonActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === cat && styles.categoryTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={handleClearFilter}
          >
            <Text style={styles.clearButtonText}>Clear All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.applyButton]}
            onPress={handleApplyFilter}
          >
            <Text style={styles.applyButtonText}>Apply Filter</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  optionsContainer: {
    marginBottom: 12,
  },
  optionButton: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    borderWidth: 2,
    borderColor: '#ddd',
    marginBottom: 12,
  },
  optionButtonActive: {
    backgroundColor: '#4ECDC4',
    borderColor: '#4ECDC4',
  },
  optionText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
    textAlign: 'center',
  },
  optionTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#ddd',
    marginRight: 8,
    marginBottom: 8,
  },
  categoryButtonActive: {
    backgroundColor: '#4ECDC4',
    borderColor: '#4ECDC4',
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 24,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
  },
  clearButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  clearButtonText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: '600',
  },
  applyButton: {
    backgroundColor: '#4ECDC4',
  },
  applyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default FilterScreen;
