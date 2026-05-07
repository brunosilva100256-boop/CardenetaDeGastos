import { router } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';

import { Expense, useExpenses } from '@/src/context/ExpensesContext';

import { styles } from './styles';

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

export default function Cardeneta() {
  const { expenses, deleteExpense } = useExpenses();
  const total = expenses.reduce((sum, expense) => sum + expense.value, 0);

  function renderExpense({ item }: { item: Expense }) {
    return (
      <View style={styles.expenseItem}>
        <View style={styles.expenseInfo}>
          <Text style={styles.expenseDescription}>{item.description}</Text>
          <Text style={styles.expenseValue}>{formatCurrency(item.value)}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Excluir gasto ${item.description}`}
          onPress={() => deleteExpense(item.id)}
          style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
        >
          <Text style={styles.deleteButtonText}>Excluir</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Total gasto</Text>
        <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/form')}
        style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
      >
        <Text style={styles.addButtonText}>Adicionar gasto</Text>
      </Pressable>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={renderExpense}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum gasto cadastrado.</Text>
        }
      />
    </View>
  );
}
